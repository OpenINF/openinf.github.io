/**
 * @file Asking GitHub which attestations it keeps for a digest.
 * @author The OpenINF Authors & Friends
 * @license MIT OR Apache-2.0 OR BlueOak-1.0.0
 * @module {type ES6Module} build/shared/attestations
 *
 * GitHub answers a digest with no attestations as not found, and may answer
 * the same way when a workflow's token asks about a repository other than its
 * own. Asking again without a token tells the two apart, but anonymous
 * requests are limited to sixty an hour for each address, and a hosted
 * runner shares its address: that limit is often spent before a job starts,
 * and the refusal that follows says nothing about the digest.
 *
 * So the token is tried first on a digest that is known to have an
 * attestation. A token that can see that one can see the rest of the
 * repository's, and its "not found" is then the answer.
 *
 * A build with no token at all, such as a pull request's preview, soon runs
 * out of anonymous requests. The published site serves a copy of every
 * bundle and has no such limit, so those can be read from there instead. A
 * copy is no less trustworthy: whoever reads it still checks its signature.
 */

/** One attestation, as GitHub returns it. */
export type Attestation = {
  bundle: unknown;
  // biome-ignore lint/style/useNamingConvention: GitHub's name
  bundle_url?: string;
};

/** Every attestation GitHub keeps in one repository for a digest. */
export type AttestationReader = (digest: string) => Promise<Attestation[]>;

/** The answers that may be about the token rather than about the digest. */
const REFUSALS = new Set([403, 404]);

const HEADERS = {
  accept: 'application/vnd.github+json',
  'x-github-api-version': '2022-11-28',
  'user-agent': 'openinf-portal-receipts',
};

/**
 * Where a digest's attestations begin.
 * @param {string} repository `owner/name` on GitHub.
 * @param {string} digest A SHA-256, in hex.
 * @returns {string} The address of the first page.
 */
const firstPage = (repository: string, digest: string) =>
  `https://api.github.com/repos/${repository}/attestations/sha256:${digest}?per_page=100`;

/**
 * Prepares to read one repository's attestations.
 * @param {object} options What to read, and how.
 * @param {string} options.repository `owner/name` on GitHub.
 * @param {string} options.knownDigest A SHA-256, in hex, that has an attestation there.
 * @param {string} [options.token] A GitHub token, for its higher rate limit.
 * @param {Function} [options.request] What to make requests with.
 * @returns {Promise<AttestationReader>} Reads the attestations for a digest.
 */
export async function attestationReader({
  repository,
  knownDigest,
  token,
  request = fetch,
}: {
  repository: string;
  knownDigest: string;
  token?: string | undefined;
  request?: typeof fetch;
}): Promise<AttestationReader> {
  const authorized = { ...HEADERS, authorization: `Bearer ${token}` };
  const tokenReads =
    Boolean(token) &&
    (await request(firstPage(repository, knownDigest), { headers: authorized }))
      .ok;

  /** Asks once, and again without the token if the refusal may be about it. */
  const ask = async (url: string) => {
    if (!token) return request(url, { headers: HEADERS });

    const response = await request(url, { headers: authorized });

    // A token that could read the repository can still expire on the way.
    return response.status === 401 ||
      (!tokenReads && REFUSALS.has(response.status))
      ? request(url, { headers: HEADERS })
      : response;
  };

  return async (digest) => {
    const found: Attestation[] = [];
    let next: string | null = firstPage(repository, digest);
    let first = true;

    while (next !== null) {
      const response = await ask(next);

      // A later page that is not found is a list cut short, not an empty one.
      if (response.status === 404 && first) break;
      if (!response.ok) {
        throw new Error(
          `${response.status} ${response.statusText} from ${next}`
        );
      }

      const body = (await response.json()) as { attestations?: Attestation[] };

      found.push(...(body.attestations ?? []));
      first = false;
      next =
        // A target cannot hold `<`. Stopping at one keeps a long run of them
        // from being scanned again from each, in quadratic time.
        /<([^<>]+)>;\s*rel="next"/.exec(
          response.headers.get('link') ?? ''
        )?.[1] ?? null;
    }

    return found;
  };
}

/**
 * Every attestation known for a commit, or `null` for a commit the place
 * asked has not heard of yet.
 */
export type CommitReader = (
  sha: string,
  digest: string
) => Promise<Attestation[] | null>;

/**
 * Prepares to read one repository's receipts from the published site. Its
 * list names every commit the last deploy knew, so a commit that is not on
 * it is one nothing can be said about yet, not one without a receipt.
 * @param {object} options What to read, and how.
 * @param {string} options.list The address of the repository's list there.
 * @param {Function} [options.request] What to make requests with.
 * @returns {Promise<CommitReader>} Reads the receipts for a commit.
 */
export async function publishedReader({
  list,
  request = fetch,
}: {
  list: string;
  request?: typeof fetch;
}): Promise<CommitReader> {
  const get = async (url: string) => {
    const response = await request(url, {
      headers: { 'user-agent': HEADERS['user-agent'] },
    });

    if (!response.ok && response.status !== 404) {
      throw new Error(`${response.status} ${response.statusText} from ${url}`);
    }

    return response;
  };

  const page = await get(list);

  if (!page.ok) throw new Error(`${page.status} from ${list}`);

  // Only links count: a commit's subject can mention any address it likes.
  const labels = new Map(
    [
      ...(await page.text()).matchAll(
        /<a\s[^<>]*?href="?([^"\s<>]+)(?:["\s][^<>]*)?>([^<]*)/g
      ),
    ].map(([, href, label]) => [href, label])
  );
  const listed = [...labels.keys()];
  const { pathname } = new URL(list);

  return async (sha) => {
    if (!listed.some((href) => href?.endsWith(`/commit/${sha}`))) return null;

    const label = labels.get(`${pathname}${sha}/`);

    if (label === undefined) return [];

    // The link says how many receipts there are when there is more than one.
    const count = Number(/^read all (\d+)$/.exec(label)?.[1] ?? 1);
    const found: Attestation[] = [];

    for (let number = 1; number <= count; number += 1) {
      const url = `${list}${sha}/receipt-${number}.sigstore.json`;
      const response = await get(url);

      if (!response.ok) throw new Error(`${response.status} from ${url}`);

      found.push({ bundle: await response.json() });
    }

    return found;
  };
}
