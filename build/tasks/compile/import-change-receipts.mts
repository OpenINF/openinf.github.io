/**
 * @file Fetches every repository's change receipts and checks them.
 * @author The OpenINF Authors & Friends
 * @license MIT OR Apache-2.0 OR BlueOak-1.0.0
 * @module {type ES6Module} build/tasks/compile/import-change-receipts
 *
 * For each repository in `RECEIPT_SOURCES` that signs receipts, this clones
 * the branch's commits (no files), hashes each commit object the way the
 * signing workflow does, asks GitHub's public API for the attestations on
 * that digest, and keeps the ones that pass `checkReceipt`. What it keeps is
 * written where `_data/changeReceipts.mjs` reads it.
 *
 * Only public data is read, and nothing is written anywhere but the cache,
 * so no repository has to give the portal access, nor the portal them.
 * `GH_TOKEN` is sent when set, for its higher rate limit.
 *
 * A fetch that fails, such as one made offline, leaves a note saying so,
 * and the site builds without receipts. With `CHANGE_RECEIPTS_REQUIRED` set
 * to `true`, as the deploy workflow sets it, the failure stops the build
 * instead: the site that gets published must not quietly lose its receipts.
 * A receipt from our own workflow that fails its checks stops the build
 * either way: something signed in our name is wrong, or the checks are.
 *
 * With `CHANGE_RECEIPTS_PREFETCHED` set to `true`, the receipts were fetched
 * by an earlier job and left where the build reads them, and this does
 * nothing but make sure they are there. That keeps the token that reads
 * GitHub's API out of the job that holds the right to publish the site.
 */

import { execFile } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdir, rename, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { promisify } from 'node:util';
import { commitObjectDigest } from '@openinf/portal/build/receipt';
import {
  CACHE_DIR,
  type CheckedReceipt,
  checkReceipt,
  DATA_FILE,
  emptyReceiptData,
  ForeignSignerError,
  RECEIPT_SOURCES,
  type ReceiptCommit,
  type ReceiptData,
  type ReceiptRepository,
  type ReceiptSource,
  trustMaterialFrom,
} from '@openinf/portal/build/receipt-pages';
import { getTrustedRoot } from '@sigstore/tuf';
import type { TrustMaterial } from '@sigstore/verify';

const run = promisify(execFile);

/**
 * A receipt from our own workflow that did not check out. Unlike a fetch
 * that fails, this stops every build, required or not: it means something
 * signed in our name is wrong, or the checks are.
 */
class ReceiptCheckError extends Error {
  override name = 'ReceiptCheckError';
}

/** How many questions to have open with GitHub at once. */
const CONCURRENCY = 6;

const git = async (args: string[]) =>
  (await run('git', args, { maxBuffer: 64 * 1024 * 1024 })).stdout;

const gitBytes = async (args: string[]) =>
  (
    await run('git', args, {
      encoding: 'buffer',
      maxBuffer: 64 * 1024 * 1024,
    })
  ).stdout;

/**
 * Brings a clone of the source's branch up to date, holding commits and no
 * files: a receipt is about the commit object, and the tree it names is not
 * needed to hash it.
 * @param {ReceiptSource} source The repository.
 * @returns {Promise<string>} The clone's directory.
 */
async function cloneOf(source: ReceiptSource) {
  const dir = join(CACHE_DIR, `${source.slug}.git`);
  const url = `https://github.com/${source.repository}.git`;
  const ref = `refs/heads/${source.branch}`;

  if (existsSync(dir)) {
    await git([
      '-C',
      dir,
      'fetch',
      '--quiet',
      '--filter=tree:0',
      url,
      `+${ref}:${ref}`,
    ]);
  } else {
    await git([
      'clone',
      '--quiet',
      '--bare',
      '--filter=tree:0',
      '--single-branch',
      '--branch',
      source.branch,
      url,
      dir,
    ]);
  }

  return dir;
}

/**
 * Whether `ancestor` is in the history of `descendant`, itself included.
 * @param {string} dir The clone.
 * @param {string} ancestor The older commit.
 * @param {string} descendant The newer commit or ref.
 * @returns {Promise<boolean>} Whether it is.
 */
async function isAncestor(dir: string, ancestor: string, descendant: string) {
  try {
    await git(['-C', dir, 'merge-base', '--is-ancestor', ancestor, descendant]);
    return true;
  } catch (error) {
    // Exit status 1 means "no"; anything else is git failing.
    if ((error as { code?: unknown }).code === 1) return false;
    throw error;
  }
}

/**
 * Every commit on the branch from its first receipted commit to its tip:
 * the receipted commit, and everything in the branch's history that is not
 * in that commit's. The signing workflow signs any commit in the branch's
 * history, one a merge brought in included, so every one is looked up.
 * @param {string} dir The clone.
 * @param {ReceiptSource} source The repository.
 * @param {string} first The first receipted commit.
 * @returns {Promise<string[]>} Their SHAs, newest first.
 */
async function landedCommits(
  dir: string,
  source: ReceiptSource,
  first: string
) {
  const tip = `refs/heads/${source.branch}`;

  if (!(await isAncestor(dir, first, tip))) {
    throw new Error(
      `${first} is not on ${source.repository}'s ${source.branch}`
    );
  }

  return (await git(['-C', dir, 'rev-list', tip, '--not', `${first}^@`]))
    .split('\n')
    .filter(Boolean);
}

type Attestation = {
  bundle: unknown;
  // biome-ignore lint/style/useNamingConvention: GitHub's name
  bundle_url?: string;
};

/**
 * The headers, with `GH_TOKEN` added when there is one. Asking without a
 * token is limited to sixty questions an hour, counted by address, and a
 * hosted runner's address is shared.
 * @param {Record<string, string>} headers The rest.
 * @returns {Record<string, string>} The headers to send.
 */
const withToken = (headers: Record<string, string>) =>
  process.env.GH_TOKEN
    ? { ...headers, authorization: `Bearer ${process.env.GH_TOKEN}` }
    : headers;

/**
 * Every attestation GitHub keeps in the repository for a digest.
 * @param {ReceiptSource} source The repository.
 * @param {string} digest The SHA-256, in hex.
 * @returns {Promise<Attestation[]>} Them, or none.
 */
async function attestationsFor(source: ReceiptSource, digest: string) {
  const found: Attestation[] = [];
  const headers: Record<string, string> = {
    accept: 'application/vnd.github+json',
    'x-github-api-version': '2022-11-28',
    'user-agent': 'openinf-portal-receipts',
  };

  let next: string | null =
    `https://api.github.com/repos/${source.repository}/attestations/sha256:${digest}?per_page=100`;

  let first = true;

  while (next !== null) {
    const authorized = process.env.GH_TOKEN !== undefined;
    let response = await fetch(next, { headers: withToken(headers) });

    // A workflow's token belongs to its own repository. GitHub may turn it
    // away for another one's data, which is public anyway, and answers some
    // requests it will not serve as not found: so a refusal, or a "none"
    // given to a token, is asked again without one before it is believed.
    if (authorized && [401, 403, 404].includes(response.status)) {
      response = await fetch(next, { headers });
    }

    // GitHub answers a digest with no attestations as not found. A later
    // page that is not found is a list cut short, not an empty one.
    if (response.status === 404 && first) break;
    if (!response.ok) {
      throw new Error(`${response.status} ${response.statusText} from ${next}`);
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
}

/**
 * Runs `work` over `items`, a few at a time, keeping their order.
 * @param {T[]} items The inputs.
 * @param {Function} work What to do with each.
 * @returns {Promise<R[]>} The results.
 */
async function inBatches<T, R>(items: T[], work: (item: T) => Promise<R>) {
  const results: R[] = [];

  for (let i = 0; i < items.length; i += CONCURRENCY) {
    // Every started task is let finish, so a receipt that failed its
    // checks is reported even when a fetch beside it failed first.
    const settled = await Promise.allSettled(
      items.slice(i, i + CONCURRENCY).map(work)
    );
    const failures = settled.flatMap((s) =>
      s.status === 'rejected' ? [s.reason as unknown] : []
    );

    if (failures.length > 0) {
      throw (
        failures.find((error) => error instanceof ReceiptCheckError) ??
        failures[0]
      );
    }
    for (const s of settled) {
      if (s.status === 'fulfilled') results.push(s.value);
    }
  }

  return results;
}

/**
 * One commit, and the receipts for it that check out.
 * @param {string} dir The clone.
 * @param {ReceiptSource} source The repository.
 * @param {string} sha The commit.
 * @param {TrustMaterial} trust Sigstore's trust root.
 * @returns {Promise<ReceiptCommit>} The commit.
 */
async function commitWithReceipts(
  dir: string,
  source: ReceiptSource,
  sha: string,
  trust: TrustMaterial
): Promise<Omit<ReceiptCommit, 'beforeSigning'>> {
  const digest = commitObjectDigest(
    await gitBytes(['-C', dir, 'cat-file', 'commit', sha])
  );
  const [committedAt = '', subject = ''] = (
    await git(['-C', dir, 'log', '-1', '--format=%cI%x00%s', sha])
  )
    .trimEnd()
    .split('\0');
  const receipts: CheckedReceipt[] = [];

  for (const attestation of await attestationsFor(source, digest)) {
    try {
      receipts.push(
        checkReceipt({
          bundle: attestation.bundle,
          bundleUrl: attestation.bundle_url,
          source,
          sha,
          digest,
          trust,
        })
      );
    } catch (error) {
      // Some other workflow's attestation about the same object: not ours
      // to publish, and not a fault either. Anything else is one of ours
      // that failed its checks.
      if (!(error instanceof ForeignSignerError)) {
        throw new ReceiptCheckError(
          `A receipt on ${source.repository}@${sha} failed its checks`,
          { cause: error }
        );
      }
      console.warn(
        `Skipping an attestation on ${source.repository}@${sha}: ${error.message}`
      );
    }
  }

  receipts.sort(
    (a, b) =>
      a.loggedAt.localeCompare(b.loggedAt) ||
      Number(a.logIndex) - Number(b.logIndex)
  );

  return { sha, subject, committedAt, receipts };
}

/**
 * Everything, for every source.
 * @returns {Promise<ReceiptData>} What the build needs.
 */
async function fetchAll(): Promise<ReceiptData> {
  // A fresh trust root, through Sigstore's TUF repository, so a key that
  // was rotated out or revoked is not trusted here a day longer than there.
  const trust = trustMaterialFrom(await getTrustedRoot());
  const repositories: ReceiptRepository[] = [];

  for (const source of RECEIPT_SOURCES) {
    if (source.firstReceipt === null) {
      repositories.push({ ...source, commits: [] });
      continue;
    }

    const dir = await cloneOf(source);
    const shas = await landedCommits(dir, source, source.firstReceipt);
    const since = source.signingSince;

    if (
      since !== null &&
      !(await isAncestor(dir, since, `refs/heads/${source.branch}`))
    ) {
      throw new Error(
        `${since} is not on ${source.repository}'s ${source.branch}`
      );
    }

    // A commit in the history of the one that brought the workflow, other
    // than that one, landed before there was anything to sign it.
    const commits = await inBatches(shas, async (sha) => ({
      ...(await commitWithReceipts(dir, source, sha, trust)),
      beforeSigning:
        since !== null && sha !== since && (await isAncestor(dir, sha, since)),
    }));

    repositories.push({ ...source, commits });
    console.log(
      `${source.repository}: ${commits.filter((c) => c.receipts.length > 0).length} of ${commits.length} commits have receipts`
    );
  }

  return { fetchedAt: new Date().toISOString(), repositories };
}

if (process.env.CHANGE_RECEIPTS_PREFETCHED === 'true') {
  if (!existsSync(DATA_FILE)) {
    throw new Error(
      `Receipts were to be fetched already, and ${DATA_FILE} is missing`
    );
  }
  console.log(`Using the receipts fetched earlier, in ${DATA_FILE}.`);
  process.exit(0);
}

await mkdir(CACHE_DIR, { recursive: true });

/**
 * The receipts, or none when they could not be fetched and are not required.
 * @returns {Promise<ReceiptData>} What to leave for the build.
 */
const receiptsOrNone = async (): Promise<ReceiptData> => {
  try {
    return await fetchAll();
  } catch (error) {
    if (error instanceof ReceiptCheckError) throw error;
    if (process.env.CHANGE_RECEIPTS_REQUIRED === 'true') throw error;

    console.warn(
      'Change receipts could not be fetched; building without them.'
    );
    console.warn(error);

    return emptyReceiptData();
  }
};

const data = await receiptsOrNone();

// Written beside the file and then moved over it, so a build reading it at
// the same moment sees the old receipts or the new ones, never half a file.
const temporary = `${DATA_FILE}.${process.pid}.tmp`;

await writeFile(temporary, `${JSON.stringify(data, null, 2)}\n`);
await rename(temporary, DATA_FILE);
