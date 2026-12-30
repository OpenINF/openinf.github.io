/**
 * @file Change receipts, checked and turned into pages anyone can read.
 * @author The OpenINF Authors & Friends
 * @license MIT OR Apache-2.0 OR BlueOak-1.0.0
 * @module {type ES6Module} build/shared/receipt-pages
 *
 * A receipt is signed where its commit lands, in the repository that holds
 * it, and GitHub keeps it there. Its facts are only readable once someone
 * fetches the bundle and decodes it, which is what these pages do for every
 * repository listed in `RECEIPT_SOURCES`: the portal's build asks GitHub's
 * public API for each repository's receipts, so no other repository needs a
 * way to write here, and a repository starts appearing once it signs.
 *
 * Nothing is shown that did not pass a check first: the signature, the
 * certificate's chain to Sigstore's root, the transparency log entry, and
 * the identity of the workflow that signed. A page is still a copy, so each
 * one says how to check the receipt without trusting this site.
 *
 * Nothing here reaches the network. The task that fetches receipts hands
 * them over, and the trust root comes in as an argument, so the checks can
 * be tested against a receipt kept beside the tests.
 */

import { bundleFromJSON } from '@sigstore/bundle';
import { X509Certificate } from '@sigstore/core';
import type { TrustedRoot } from '@sigstore/protobuf-specs';
import {
  type TrustMaterial,
  toSignedEntity,
  toTrustMaterial,
  type VerificationPolicy,
  Verifier,
} from '@sigstore/verify';
import { z } from 'zod';

/** Where receipts come from, and what to call them here. */
export type ReceiptSource = {
  /** `owner/name` on GitHub. */
  repository: string;
  /**
   * The path segment the repository's pages sit under. Not always its name:
   * a site upload leaves out anything named `.github`.
   */
  slug: string;
  /** What a reader calls the repository. */
  name: string;
  /** The branch receipts are signed for, and only for. */
  branch: string;
  /**
   * The oldest commit on `branch` that has a receipt, or `null` while the
   * repository signs none. Commits from here to the branch's tip are listed,
   * with or without one; asking about older commits would only find none.
   */
  firstReceipt: string | null;
  /**
   * The commit that brought the signing workflow to `branch`, once there is
   * one. A commit older than it without a receipt landed before receipts
   * existed, and is shown as that rather than as one that was missed.
   */
  signingSince: string | null;
};

/**
 * Every repository whose receipts get pages. A repository that starts
 * signing gets its first receipted commit here, and nothing else changes:
 * its workflow keeps the path and branch rules below.
 */
export const RECEIPT_SOURCES: readonly ReceiptSource[] = [
  {
    repository: 'OpenINF/openinf.github.io',
    slug: 'portal',
    name: 'Portal',
    branch: 'live',
    firstReceipt: 'dc96b317cc6155f13942ad757f57dd7c103f690c',
    signingSince: 'e1ef413e80ca558539c5125212aaf569b4761a25',
  },
  {
    repository: 'OpenINF/sdk',
    slug: 'sdk',
    name: 'SDK',
    branch: 'main',
    firstReceipt: '69654f1d39cb90556d55e0eb7668b20fc8ffe883',
    signingSince: '69654f1d39cb90556d55e0eb7668b20fc8ffe883',
  },
  {
    repository: 'OpenINF/.github',
    slug: 'org-defaults',
    name: 'Org defaults',
    branch: 'main',
    firstReceipt: '8486ba3d0c07413dd10e80494704dd1a60f89022',
    signingSince: '8486ba3d0c07413dd10e80494704dd1a60f89022',
  },
];

/** The workflow that signs receipts, at the same path in every repository. */
export const RECEIPT_WORKFLOW = '.github/workflows/change-receipt.yml';

/** Who vouches for a GitHub Actions workflow's identity to Sigstore. */
export const RECEIPT_ISSUER = 'https://token.actions.githubusercontent.com';

/** Every version of the change receipt shares this prefix. */
export const RECEIPT_TYPE_PREFIX = 'https://open.inf.is/receipts/change/';

/**
 * The versions whose fields these pages know how to lay out. A receipt of
 * another version still gets a page, with its predicate shown as signed.
 */
export const KNOWN_RECEIPT_TYPES: ReadonlySet<string> = new Set([
  'https://open.inf.is/receipts/change/v0.1',
  'https://open.inf.is/receipts/change/v0.2',
]);

/**
 * The certificate a source's receipts must be signed with: the workflow on
 * the source's branch, run in that repository. A receipt any other workflow
 * signed is not one of ours, however it describes itself.
 * @param {ReceiptSource} source Where the receipt should come from.
 * @returns {string} The certificate's subject alternative name.
 */
export const signerIdentity = (source: ReceiptSource) =>
  `https://github.com/${source.repository}/${RECEIPT_WORKFLOW}@refs/heads/${source.branch}`;

/** Fulcio's extension for the ref the workflow ran on. */
const SOURCE_REPOSITORY_REF = [1, 3, 6, 1, 4, 1, 57264, 1, 14];

/** Fulcio's extension for the repository the workflow ran in. */
const SOURCE_REPOSITORY_URI = [1, 3, 6, 1, 4, 1, 57264, 1, 12];

/**
 * A string as the certificate stores Fulcio's newer extensions: a DER
 * UTF8String. Older releases of the verifier compare those values as raw
 * bytes, so the policy carries them already encoded.
 * @param {string} text The value.
 * @returns {Buffer} Its DER encoding.
 */
export function derUtf8String(text: string) {
  const bytes = Buffer.from(text, 'utf8');
  const length = [];

  for (let n = bytes.length; n > 0; n = Math.floor(n / 256)) {
    length.unshift(n % 256);
  }

  const header =
    bytes.length < 128 ? [bytes.length] : [0x80 | length.length, ...length];

  return Buffer.concat([Buffer.from([0x0c, ...header]), bytes]);
}

/**
 * What the certificate has to say. Sigstore matches the name as a regular
 * expression, so it is escaped and anchored here: the dot in a repository's
 * name would otherwise stand for any character, and an unanchored name for
 * any identity that contains it.
 * @param {ReceiptSource} source Where the receipt should come from.
 * @returns {VerificationPolicy} The policy to check the signer against.
 */
export function receiptPolicy(source: ReceiptSource): VerificationPolicy {
  const escaped = signerIdentity(source).replace(
    /[.*+?^${}()|[\]\\/]/g,
    '\\$&'
  );

  return {
    subjectAlternativeName: new RegExp(`^${escaped}$`),
    extensions: { issuer: RECEIPT_ISSUER },
    oids: [
      {
        oid: { id: SOURCE_REPOSITORY_REF },
        value: derUtf8String(`refs/heads/${source.branch}`),
      },
      {
        oid: { id: SOURCE_REPOSITORY_URI },
        value: derUtf8String(`https://github.com/${source.repository}`),
      },
    ],
  };
}

/**
 * Turns Sigstore's trust root, as its TUF repository serves it, into what
 * the checks need.
 * @param {TrustedRoot} root The parsed trust root.
 * @returns {TrustMaterial} The keys and certificates to check against.
 */
export const trustMaterialFrom = (root: TrustedRoot) => toTrustMaterial(root);

const Statement = z.object({
  _type: z.literal('https://in-toto.io/Statement/v1'),
  subject: z
    .array(
      z.object({
        name: z.string(),
        digest: z.object({ sha256: z.string() }),
      })
    )
    .length(1),
  predicateType: z.string().startsWith(RECEIPT_TYPE_PREFIX),
  predicate: z.record(z.string(), z.unknown()),
});

const Run = z.object({
  name: z.string(),
  app: z.string(),
  status: z.string(),
  conclusion: z.string().nullable(),
  url: z.string(),
  startedAt: z.string().nullable().optional(),
  completedAt: z.string().nullable(),
});

/** The fields of versions 0.1 and 0.2, which differ only in what they keep. */
export const ChangePredicate = z.object({
  repository: z.string(),
  commit: z.object({
    sha: z.string(),
    tree: z.string(),
    parents: z.array(z.string()),
    author: z.string(),
    committer: z.string(),
    subject: z.string(),
  }),
  pullRequest: z
    .object({
      number: z.number(),
      url: z.string(),
      title: z.string(),
      author: z.string(),
      baseRef: z.string(),
      headSha: z.string(),
      headTree: z.string().nullable().optional(),
      mergedAt: z.string(),
      mergedBy: z.string(),
      landingRequestedBy: z.string().nullable(),
    })
    .nullable(),
  checks: z.object({
    sha: z.string().nullable(),
    treeMatched: z.boolean().nullable().optional(),
    passed: z.boolean(),
    reason: z.string(),
    runs: z.array(Run),
    statuses: z.array(z.object({ context: z.string(), state: z.string() })),
  }),
  aiReview: z
    .object({
      reviewer: z.string(),
      check: z.string(),
      conclusion: z.string().nullable(),
      completedAt: z.string().nullable(),
      url: z.string(),
    })
    .nullable(),
  reviews: z.array(
    z.object({
      login: z.string(),
      state: z.string(),
      commitId: z.string(),
      submittedAt: z.string(),
      onPullRequestHead: z.boolean(),
    })
  ),
  declared: z.object({
    trailers: z.array(z.object({ token: z.string(), value: z.string() })),
  }),
  observedAt: z.string(),
});

export type ChangePredicate = z.infer<typeof ChangePredicate>;

/** A receipt that passed every check, ready to be shown. */
export type CheckedReceipt = {
  predicateType: string;
  /** The predicate's fields, or `null` for a version not known here. */
  predicate: ChangePredicate | null;
  /** The predicate exactly as signed, for readers who want all of it. */
  predicateJson: string;
  /** The Rekor entry that logged the signature. */
  logIndex: string;
  /** When Rekor logged it, as an ISO 8601 time. */
  loggedAt: string;
  /** GitHub's number for the attestation, when its address gives one. */
  attestationId: string | null;
  /** The Sigstore bundle, as GitHub returned it. */
  bundleJson: string;
};

/** Thrown for an attestation that some other identity signed. */
export class ForeignSignerError extends Error {
  override name = 'ForeignSignerError';
}

/**
 * Checks one attestation GitHub returned for a commit, and reads it.
 *
 * GitHub keeps every attestation a repository makes about a digest, so one
 * that another workflow signed may turn up; that throws
 * `ForeignSignerError`, and is not ours to show, whether it verifies or
 * not. Once the certificate names our workflow, anything that fails is a
 * fault and throws as it is, the signature and the identity's other
 * extensions included: a mistake in these checks must stop the build, not
 * quietly drop every receipt from the site. Only a workflow that can write
 * attestations in the repository can put a bundle there at all.
 * @param {object} input What to check.
 * @param {unknown} input.bundle The attestation's Sigstore bundle.
 * @param {string} [input.bundleUrl] Where GitHub said the bundle is stored.
 * @param {ReceiptSource} input.source The repository it should come from.
 * @param {string} input.sha The commit it should be for.
 * @param {string} input.digest The SHA-256 of that commit's object, in hex.
 * @param {TrustMaterial} input.trust Sigstore's trust root.
 * @returns {CheckedReceipt} The receipt, checked.
 */
export function checkReceipt(input: {
  bundle: unknown;
  bundleUrl?: string;
  source: ReceiptSource;
  sha: string;
  digest: string;
  trust: TrustMaterial;
}): CheckedReceipt {
  const { source, sha, digest } = input;
  const where = `${source.repository}@${sha}`;
  // Sorting ours from the rest goes by the name the certificate claims,
  // read straight from its bytes in the JSON before anything else is parsed
  // or checked: another workflow's attestation may not verify against this
  // trust root at all (one signed through GitHub's own Sigstore instance,
  // say), or may be in a shape or carry a timestamp this library cannot
  // read, and must not stop the build for that. The claim decides only
  // which way a failure goes. A bundle that claims our workflow is parsed
  // and checked in full below, and any failure there throws.
  const claimed = claimedSigner(input.bundle);

  if (claimed !== signerIdentity(source)) {
    throw new ForeignSignerError(`${where}: signed by ${claimed}`);
  }

  // Parsing the JSON form checks the bundle's shape, not its signature.
  // biome-ignore lint/suspicious/noExplicitAny: bundleFromJSON validates it
  const bundle = bundleFromJSON(input.bundle as any);
  const entity = toSignedEntity(bundle);
  const verifier = new Verifier(input.trust);

  verifier.verify(entity, receiptPolicy(source));

  if (bundle.content.$case !== 'dsseEnvelope') {
    throw new Error(`${where}: not a signed in-toto statement`);
  }

  const envelope = bundle.content.dsseEnvelope;

  if (envelope.payloadType !== 'application/vnd.in-toto+json') {
    throw new Error(`${where}: payload is ${envelope.payloadType}`);
  }

  const statement = Statement.parse(
    JSON.parse(Buffer.from(envelope.payload).toString('utf8'))
  );

  // The signature binds the statement; this binds the statement to the
  // commit the page will name. A receipt for any other object is not about
  // this commit, whatever its predicate says.
  if (statement.subject[0]?.digest.sha256 !== digest) {
    throw new Error(`${where}: subject digest differs`);
  }

  let predicate: ChangePredicate | null = null;

  if (KNOWN_RECEIPT_TYPES.has(statement.predicateType)) {
    predicate = ChangePredicate.parse(statement.predicate);

    if (predicate.repository !== source.repository) {
      throw new Error(`${where}: receipt names another repository`);
    }
    if (predicate.commit.sha !== sha) {
      throw new Error(`${where}: receipt names another commit`);
    }
  }

  const entry = bundle.verificationMaterial.tlogEntries[0];

  if (entry === undefined) throw new Error('no transparency log entry');

  return {
    predicateType: statement.predicateType,
    predicate,
    predicateJson: losslessJson(envelope.payload),
    logIndex: String(entry.logIndex),
    loggedAt: new Date(Number(entry.integratedTime) * 1000).toISOString(),
    attestationId: attestationIdFrom(input.bundleUrl),
    bundleJson: JSON.stringify(input.bundle, null, 2),
  };
}

/**
 * The identity a bundle's signing certificate claims, unchecked, read from
 * the bundle's JSON form without parsing the rest of it. A bundle with no
 * certificate, or one that cannot be read, claims nothing.
 * @param {unknown} json The bundle, as GitHub returned it.
 * @returns {string | undefined} The certificate's subject alternative name.
 */
function claimedSigner(json: unknown) {
  const material = (
    json as {
      verificationMaterial?: {
        certificate?: { rawBytes?: unknown };
        x509CertificateChain?: { certificates?: { rawBytes?: unknown }[] };
      };
    } | null
  )?.verificationMaterial;
  const raw =
    material?.certificate?.rawBytes ??
    material?.x509CertificateChain?.certificates?.[0]?.rawBytes;

  if (typeof raw !== 'string') return undefined;
  try {
    return X509Certificate.parse(Buffer.from(raw, 'base64')).subjectAltName;
  } catch {
    return undefined;
  }
}

/**
 * A signed statement's predicate, laid out for reading, with every number
 * exactly as it was signed. Parsing to JavaScript numbers and back would
 * round any integer past 2^53, and the page would show a fact the receipt
 * does not say.
 * @param {Uint8Array} payload The statement, as signed.
 * @returns {string} Its predicate as indented JSON.
 */
export function losslessJson(payload: Uint8Array) {
  // Node has had JSON.rawJSON since 21; TypeScript's lib does not know it.
  // biome-ignore lint/style/useNamingConvention: the standard's own name
  const { rawJSON } = JSON as JSON & { rawJSON(text: string): unknown };
  const statement = JSON.parse(
    Buffer.from(payload).toString('utf8'),
    (_key, value, context?: { source?: string }) =>
      typeof value === 'number' && context?.source !== undefined
        ? rawJSON(context.source)
        : value
  );

  return JSON.stringify(statement.predicate, null, 2);
}

/**
 * GitHub's number for an attestation. The API does not return it, but the
 * address it gives for the stored bundle ends in it, and the attestation's
 * page on GitHub is named by it. Anything else gives `null`, and the page
 * links to the repository's list instead.
 * @param {string} [url] The `bundle_url` GitHub returned.
 * @returns {string | null} The number, as digits.
 */
export function attestationIdFrom(url: string | undefined) {
  if (url === undefined) return null;

  try {
    const match = /\/(\d+)\.json(?:\.sn)?$/.exec(new URL(url).pathname);

    return match?.[1] ?? null;
  } catch {
    return null;
  }
}

/** One commit on a source's branch, with whatever receipts it has. */
export type ReceiptCommit = {
  sha: string;
  /** The commit's subject line, as git prints it. */
  subject: string;
  /** When it was committed, as an ISO 8601 time. */
  committedAt: string;
  /** Its receipts, oldest first. */
  receipts: CheckedReceipt[];
  /** Whether it landed before the signing workflow did. */
  beforeSigning: boolean;
};

/** A source and its commits, newest first. */
export type ReceiptRepository = ReceiptSource & {
  commits: ReceiptCommit[];
};

/** What the fetching task leaves for the build. */
export type ReceiptData = {
  /** When the receipts were fetched, or `null` when they could not be. */
  fetchedAt: string | null;
  repositories: ReceiptRepository[];
};

/**
 * Where the fetching task keeps its clones, and the file it leaves for the
 * build. Under `node_modules/` so that neither Eleventy nor git sees them.
 */
export const CACHE_DIR = 'node_modules/.cache/change-receipts';
export const DATA_FILE = `${CACHE_DIR}/receipts.json`;

/** What the build gets when nothing was fetched. */
export const emptyReceiptData = (): ReceiptData => ({
  fetchedAt: null,
  repositories: RECEIPT_SOURCES.map((source) => ({ ...source, commits: [] })),
});

/** Where a repository's list of receipts is. */
export const repositoryUrl = (source: ReceiptSource) =>
  `/receipts/${source.slug}/`;

/** Where one commit's receipts are. */
export const commitUrl = (source: ReceiptSource, sha: string) =>
  `/receipts/${source.slug}/${sha}/`;

/** Where one of its bundles can be downloaded. */
export const bundleUrl = (source: ReceiptSource, sha: string, n: number) =>
  `${commitUrl(source, sha)}receipt-${n}.sigstore.json`;

// Every page here is built from constants and from values passed through
// escapeHtml, link, code or time. The XSS lint tells markup from text by
// names alone, so where it cannot follow that, the expression is marked
// `/* safe */`. A new value spliced into markup still has to be escaped.

const ESCAPES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

/**
 * Escapes text for HTML, in content or in a quoted attribute. Nearly every
 * value on these pages was typed by someone: a pull request's title, a
 * commit's author, a trailer.
 * @param {unknown} value What to show.
 * @returns {string} It, safe to put in markup.
 */
export const escapeHtml = (value: unknown) =>
  String(value).replace(/[&<>"']/g, (c) => ESCAPES[c] ?? c);

/** The site's own origin, which a path on it resolves against. */
export const SITE_ORIGIN = 'https://open.inf.is';

/**
 * Whether an address is one a reader can safely follow: HTTPS, a path on
 * this site, or a place on this page. A value from a receipt is signed, not
 * trusted: `javascript:` is a URL too, and `//host` or `/\host` leaves the
 * site while looking like a path, so a path is resolved the way a browser
 * would and kept only if it stays here.
 * @param {string} href Where it goes.
 * @returns {boolean} Whether to make it a link.
 */
export function isSafeHref(href: string) {
  if (/^#[\w-]+$/.test(href)) return true;

  try {
    const url = new URL(href, `${SITE_ORIGIN}/`);

    return href.startsWith('https://')
      ? url.protocol === 'https:'
      : url.origin === SITE_ORIGIN && href.startsWith('/');
  } catch {
    return false;
  }
}

/**
 * A link, where the address is safe to follow, and the text alone where not.
 * @param {string} href Where it goes.
 * @param {string} text What it says, already escaped.
 * @returns {string} An anchor, or the text alone.
 */
export const link = (href: string, text: string) =>
  isSafeHref(href) ? `<a href="${escapeHtml(href)}">${text}</a>` : text;

const code = (value: unknown) => `<code>${escapeHtml(value)}</code>`;

/**
 * A moment, readable, with the exact value kept for machines. Times are
 * shown in UTC, as GitHub and Rekor record them; a value that is not a time
 * is shown as it came.
 * @param {string | null | undefined} iso An ISO 8601 time.
 * @returns {string} The markup, or nothing for an empty value.
 */
export const time = (iso: string | null | undefined) => {
  if (!iso) return '';

  const date = new Date(iso);

  if (Number.isNaN(date.getTime())) return escapeHtml(iso);

  const utc = date.toISOString();
  const shown = `${utc.slice(0, 10)} ${utc.slice(11, 16)} UTC`;

  return `<time datetime="${escapeHtml(utc)}">${shown}</time>`;
};

const short = (sha: string) => sha.slice(0, 7);

const githubCommit = (source: ReceiptSource, sha: string) =>
  `https://github.com/${source.repository}/commit/${sha}`;

/** The format page for a receipt's version, where the site has one. */
const formatPage = (predicateType: string) =>
  KNOWN_RECEIPT_TYPES.has(predicateType)
    ? `${predicateType.replace('https://open.inf.is', '')}/`
    : null;

/**
 * A table, with its cells already marked up.
 * @param {string[]} head The column headings, as text.
 * @param {string[][]} rows The rows, as markup.
 * @returns {string} The table.
 */
const table = (head: string[], rows: string[][]) =>
  /* safe */ [
    '<table>',
    `<thead><tr>${head.map((h) => `<th scope="col">${escapeHtml(h)}</th>`).join('')}</tr></thead>`,
    '<tbody>',
    ...rows.map(
      (row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join('')}</tr>`
    ),
    '</tbody>',
    '</table>',
  ].join('\n');

/**
 * A list of names and values, with the values already marked up.
 * @param {[string, string][]} items Each name and its value.
 * @returns {string} The list.
 */
const facts = (items: [string, string][]) =>
  /* safe */ [
    '<dl class="receipt-facts">',
    ...items.map(
      ([name, value]) =>
        `<div><dt>${escapeHtml(name)}</dt><dd>${value === '' ? 'none' : value}</dd></div>`
    ),
    '</dl>',
  ].join('\n');

/**
 * The fields of one receipt, laid out under headings of the given level.
 * @param {ReceiptSource} source The repository.
 * @param {ChangePredicate} p The predicate.
 * @param {string} id What to start heading ids with.
 * @param {number} level The headings' level.
 * @returns {string} The markup.
 */
function predicateSections(
  source: ReceiptSource,
  p: ChangePredicate,
  id: string,
  level: number
) {
  const h = (slug: string, text: string) =>
    `<h${level} id="${id}-${slug}">${escapeHtml(text)}</h${level}>`;
  const out: string[] = [];

  out.push(
    h('commit', 'Commit'),
    facts([
      ['SHA', link(githubCommit(source, p.commit.sha), code(p.commit.sha))],
      ['Subject', escapeHtml(p.commit.subject)],
      ['Author', escapeHtml(p.commit.author)],
      ['Committer', escapeHtml(p.commit.committer)],
      ['Tree', code(p.commit.tree)],
      ['Parents', p.commit.parents.map(code).join(', ')],
    ])
  );

  out.push(h('pull-request', 'Pull request'));
  if (p.pullRequest === null) {
    /* safe */ out.push(
      '<p>The commit did not land through a pull request.</p>'
    );
  } else {
    const pr = p.pullRequest;
    const prFacts: [string, string][] = [
      ['Number', link(pr.url, `#${escapeHtml(pr.number)}`)],
      ['Title', escapeHtml(pr.title)],
      ['Opened by', escapeHtml(pr.author)],
      ['Merged into', code(pr.baseRef)],
      ['Last head commit', code(pr.headSha)],
    ];

    if (typeof pr.headTree === 'string' && pr.headTree !== '') {
      prFacts.push(['Head tree', code(pr.headTree)]);
    }

    prFacts.push(
      ['Merged at', time(pr.mergedAt)],
      ['Merged by', escapeHtml(pr.mergedBy)],
      [
        'Landing asked for by',
        pr.landingRequestedBy === null ? '' : escapeHtml(pr.landingRequestedBy),
      ]
    );

    out.push(facts(prFacts));
  }

  out.push(
    h('checks', 'Checks'),
    `<p>${
      p.checks.passed
        ? 'The receipt’s check verdict was passing'
        : `The receipt’s check verdict was not passing: ${escapeHtml(p.checks.reason || 'see below')}`
    }${p.checks.sha ? `, on ${code(p.checks.sha)}` : ''}. The verdict leaves out the commit queue’s own ${code('Land')} check, which may still have been running; it is listed with the rest.</p>`
  );
  if (typeof p.checks.treeMatched === 'boolean') {
    /* safe */ out.push(
      p.checks.treeMatched
        ? '<p>The landed commit’s tree matches the pull request’s last head commit, so the checked code is the code that landed.</p>'
        : '<p>The landed commit’s tree differs from the pull request’s last head commit, usually because other changes landed first. The checks may not have run on this exact combination.</p>'
    );
  }
  if (p.checks.runs.length > 0) {
    out.push(
      table(
        ['Check', 'App', 'Result', 'Finished'],
        p.checks.runs.map((run) => [
          link(run.url, escapeHtml(run.name)),
          escapeHtml(run.app),
          escapeHtml(run.conclusion ?? run.status),
          time(run.completedAt),
        ])
      )
    );
  }
  if (p.checks.statuses.length > 0) {
    out.push(
      table(
        ['Status', 'State'],
        p.checks.statuses.map((s) => [
          escapeHtml(s.context),
          escapeHtml(s.state),
        ])
      )
    );
  }

  out.push(h('ai-review', 'Automated review'));
  if (p.aiReview === null) {
    /* safe */ out.push('<p>The automated reviewer’s check did not run.</p>');
  } else {
    const ai = p.aiReview;

    out.push(
      facts([
        ['Reviewer', escapeHtml(ai.reviewer)],
        ['Check', link(ai.url, escapeHtml(ai.check))],
        ['Result', escapeHtml(ai.conclusion ?? 'not finished')],
        ['Finished', time(ai.completedAt)],
      ])
    );
  }

  out.push(h('reviews', 'Reviews'));
  if (p.reviews.length === 0) {
    /* safe */ out.push('<p>No reviews.</p>');
  } else {
    out.push(
      table(
        ['Reviewer', 'Verdict', 'Submitted', 'On last head commit'],
        p.reviews.map((r) => [
          escapeHtml(r.login),
          escapeHtml(r.state),
          time(r.submittedAt),
          r.onPullRequestHead ? 'yes' : 'no',
        ])
      )
    );
  }

  /* safe */ out.push(
    /* safe */ h('declared', 'Declared in the commit message'),
    '<p>Trailers are what the commit’s author typed. The workflow copied them, and did not check them.</p>'
  );
  if (p.declared.trailers.length === 0) {
    /* safe */ out.push('<p>No trailers.</p>');
  } else {
    out.push(
      table(
        ['Trailer', 'Value'],
        p.declared.trailers.map((t) => [
          escapeHtml(t.token),
          escapeHtml(t.value),
        ])
      )
    );
  }

  out.push(`<p>GitHub reported these facts by ${time(p.observedAt)}.</p>`);

  return out.join('\n');
}

/**
 * The body of a commit's receipt page.
 * @param {ReceiptSource} source The repository.
 * @param {ReceiptCommit} commit The commit and its receipts.
 * @param {string} fetchedAt When the receipts were fetched and checked.
 * @returns {string} The markup.
 */
export function renderCommitPage(
  source: ReceiptSource,
  commit: ReceiptCommit,
  fetchedAt: string
) {
  const many = commit.receipts.length > 1;
  const out: string[] = [
    `<p>The signed change receipt${many ? 's' : ''} for commit ${link(
      githubCommit(source, commit.sha),
      code(commit.sha)
    )} in ${link(`https://github.com/${source.repository}`, escapeHtml(source.repository))}, ${escapeHtml(commit.subject)}.</p>`,
    `<p>When this page was built, at ${time(fetchedAt)}, every signature below was checked: it chains to Sigstore’s root, it is logged in the public Rekor transparency log, and it was made by ${code(RECEIPT_WORKFLOW)} on ${code(`refs/heads/${source.branch}`)} in ${escapeHtml(source.repository)}. A signature says which workflow wrote the facts, not that they are true. To rely on a receipt without trusting this site, ${link('#verify', 'check it yourself')}.</p>`,
  ];

  if (many) {
    out.push(
      `<p>This commit went through the signing workflow ${commit.receipts.length} times, so it has ${commit.receipts.length} receipts, oldest first.</p>`
    );
  }

  for (const [index, receipt] of commit.receipts.entries()) {
    const n = index + 1;
    const id = `receipt-${n}`;
    const level = many ? 3 : 2;
    const format = formatPage(receipt.predicateType);

    if (many) {
      out.push(`<h2 id="${id}">Receipt ${n}</h2>`);
    }

    out.push(
      facts([
        [
          'Format',
          format === null
            ? code(receipt.predicateType)
            : link(format, code(receipt.predicateType)),
        ],
        ['Logged at', time(receipt.loggedAt)],
        [
          'Rekor entry',
          link(
            `https://search.sigstore.dev/?logIndex=${encodeURIComponent(receipt.logIndex)}`,
            escapeHtml(receipt.logIndex)
          ),
        ],
        [
          'GitHub attestation',
          receipt.attestationId === null
            ? link(
                `https://github.com/${source.repository}/attestations`,
                'listed on GitHub'
              )
            : link(
                `https://github.com/${source.repository}/attestations/${receipt.attestationId}`,
                `#${escapeHtml(receipt.attestationId)}`
              ),
        ],
        [
          'Bundle',
          link(bundleUrl(source, commit.sha, n), `receipt-${n}.sigstore.json`),
        ],
      ])
    );

    if (receipt.predicate === null) {
      /* safe */ out.push(
        '<p>This site does not lay out this version of the receipt yet. Its predicate, as signed:</p>'
      );
    } else {
      out.push(predicateSections(source, receipt.predicate, id, level));
    }

    out.push(
      `<details><summary>The predicate, as signed</summary><pre><code class="language-json">${escapeHtml(
        receipt.predicateJson
      )}</code></pre></details>`
    );
  }

  out.push(verifySection(source, commit));

  return out.join('\n');
}

/**
 * How to check a commit's receipts without trusting this site.
 * @param {ReceiptSource} source The repository.
 * @param {ReceiptCommit} commit The commit.
 * @returns {string} The markup.
 */
function verifySection(source: ReceiptSource, commit: ReceiptCommit) {
  const repo = shellQuote(source.repository);
  const flags = (type: string) =>
    [
      `  --repo ${repo} \\`,
      `  --predicate-type ${shellQuote(type)} \\`,
      `  --signer-workflow ${shellQuote(`${source.repository}/${RECEIPT_WORKFLOW}`)} \\`,
      `  --source-ref ${shellQuote(`refs/heads/${source.branch}`)}`,
    ].join('\n');
  const types = [...new Set(commit.receipts.map((r) => r.predicateType))];
  const clone = [
    `git clone --filter=tree:0 --no-checkout ${shellQuote(`https://github.com/${source.repository}.git`)}`,
    'commit_file="$(mktemp)"',
    `git -C ${shellQuote(source.repository.split('/')[1] ?? '')} cat-file commit ${shellQuote(commit.sha)} > "$commit_file" ||`,
    '  rm -f "$commit_file"',
    'test -f "$commit_file" &&',
  ].join('\n');
  const verify = types
    .map((type) => `gh attestation verify "$commit_file" \\\n${flags(type)}`)
    .join(' &&\n');
  // A failed write removes the file, part written or not, so every command
  // stops before checking anything against an object that is not whole.
  const written = 'test -f "$commit_file" &&';
  const read = types
    .map(
      (type) =>
        `gh attestation verify "$commit_file" \\\n${flags(type)} \\\n  --format json \\\n  --jq '.[].verificationResult.statement.predicate'`
    )
    .join(' &&\n');
  // Each bundle with its own version, a v0.1 bundle checked as v0.2 fails,
  // and its own block, so a reader who downloaded one can check that one.
  const offline = commit.receipts.map(
    (receipt, index) =>
      `<pre><code class="language-bash">${escapeHtml(
        `${written}\ngh attestation verify "$commit_file" \\\n  --bundle receipt-${index + 1}.sigstore.json \\\n${flags(receipt.predicateType)}`
      )}</code></pre>`
  );

  return /* safe */ [
    '<h2 id="verify">Check it yourself</h2>',
    `<p>A receipt is signed over the commit object, exactly as git stores it. Get the object from a clone, then check it with the ${link('https://cli.github.com/', 'GitHub CLI')}, signed in:</p>`,
    `<pre><code class="language-bash">${escapeHtml(`${clone}\n${verify}`)}</code></pre>`,
    '<p>That says whether the signature holds. To read the facts it signed, ask for them as JSON:</p>',
    `<pre><code class="language-bash">${escapeHtml(`${written}\n${read}`)}</code></pre>`,
    `<p>To check a bundle downloaded from this page against the same rules, without asking GitHub for it, name it:</p>`,
    ...offline,
  ].join('\n');
}

/**
 * Quotes a value for a POSIX shell, leaving it bare when nothing in it needs
 * quoting. A receipt's version comes from the receipt, and a command a
 * reader pastes must pass it as one argument, whatever it holds.
 * @param {string} value The argument.
 * @returns {string} It, safe to paste.
 */
export const shellQuote = (value: string) =>
  /^[\w@%+=:,./-]+$/.test(value)
    ? value
    : `'${value.replaceAll("'", `'\\''`)}'`;

/**
 * The body of a repository's list of receipts.
 * @param {ReceiptRepository} repository The repository and its commits.
 * @returns {string} The markup.
 */
export function renderRepositoryPage(repository: ReceiptRepository) {
  const repo = link(
    `https://github.com/${repository.repository}`,
    escapeHtml(repository.repository)
  );

  if (repository.firstReceipt === null) {
    return `<p>${repo} does not sign change receipts yet. Its commits will be listed here once it does.</p>`;
  }
  if (repository.commits.length === 0) {
    return `<p>The receipts for ${repo} could not be fetched when this page was built.</p>`;
  }

  const signed = repository.commits.filter((c) => c.receipts.length > 0).length;

  return [
    `<p>Every commit on ${code(repository.branch)} in ${repo} since receipts began, newest first. ${signed} of ${repository.commits.length} have a receipt. Some older commits were signed by hand after the workflow arrived; one that landed before it and was not is marked so. Any other commit without a receipt landed alongside others in one push, or while the workflow failed.</p>`,
    table(
      ['Committed', 'Commit', 'Subject', 'Receipt'],
      repository.commits.map((commit) => [
        time(commit.committedAt),
        link(githubCommit(repository, commit.sha), code(short(commit.sha))),
        escapeHtml(commit.subject),
        commit.receipts.length === 0
          ? commit.beforeSigning
            ? 'landed before receipts'
            : 'none'
          : link(
              commitUrl(repository, commit.sha),
              commit.receipts.length === 1
                ? 'read'
                : `read all ${commit.receipts.length}`
            ),
      ])
    ),
  ].join('\n');
}

/**
 * The body of the list of repositories.
 * @param {ReceiptData} data Everything fetched.
 * @returns {string} The markup.
 */
export function renderIndexPage(data: ReceiptData) {
  const out = /* safe */ [
    `<p>A change receipt is a signed record of how one commit landed: the pull request it came through, the checks that ran on it, the reviews it got, and the trailers its message declares. A GitHub Actions workflow signs one for each commit that lands, through ${link('https://www.sigstore.dev/', 'Sigstore')}, and logs it in the public ${link('https://docs.sigstore.dev/logging/overview/', 'Rekor')} transparency log. The ${link('/receipts/change/v0.2/', 'format page')} says what each field means.</p>`,
    '<p>The pages here show each receipt’s fields once its signature has been checked, and say how to check it without trusting this site.</p>',
  ];

  if (data.fetchedAt === null) {
    /* safe */ out.push(
      '<p>The receipts could not be fetched when this site was built.</p>'
    );
  }

  out.push(
    table(
      ['Repository', 'Receipts'],
      data.repositories.map((r) => {
        const count = r.commits.reduce(
          (sum, c) => sum + (c.receipts.length > 0 ? 1 : 0),
          0
        );

        return [
          link(repositoryUrl(r), escapeHtml(r.name)),
          r.firstReceipt === null
            ? 'not signing yet'
            : `${count} commit${count === 1 ? '' : 's'}`,
        ];
      })
    )
  );

  return out.join('\n');
}

/** One commit page, as the build lays it out. */
export type CommitPage = {
  source: ReceiptSource;
  commit: ReceiptCommit;
  url: string;
  title: string;
  body: string;
};

/** One downloadable bundle. */
export type BundleFile = { url: string; json: string };

/**
 * What the home page shows of a receipt: the few facts from a commit's
 * newest one that a reader can take in at a glance.
 * @param {ReceiptCommit} commit A commit with a receipt.
 * @returns {object | undefined} The facts, or nothing for a version of the
 *   receipt whose fields are not known here.
 */
function receiptSummary(commit: ReceiptCommit) {
  const receipt = commit.receipts.at(-1);

  if (!receipt?.predicate) return undefined;

  const { checks, aiReview, declared, pullRequest } = receipt.predicate;
  const valuesOf = (token: string) =>
    declared.trailers
      .filter((trailer) => trailer.token.toLowerCase() === token)
      .map((trailer) => trailer.value.split(' <', 1)[0] ?? '');

  return {
    sha: short(commit.sha),
    loggedAt: receipt.loggedAt,
    logIndex: receipt.logIndex,
    pullRequest: pullRequest?.number,
    checksPassed:
      checks.runs.filter((run) => run.conclusion === 'success').length +
      checks.statuses.filter((status) => status.state === 'success').length,
    aiReview: aiReview?.conclusion === 'success' ? aiReview.reviewer : null,
    aiHelp: valuesOf('assisted-by'),
    signedOffBy: valuesOf('signed-off-by'),
  };
}

/**
 * Everything the templates need, from what the fetching task left.
 * @param {ReceiptData} data Everything fetched.
 * @returns {object} The pages to write.
 */
export function receiptPages(data: ReceiptData) {
  const commits: CommitPage[] = [];
  const bundles: BundleFile[] = [];
  const fetchedAt = data.fetchedAt ?? '';

  for (const repository of data.repositories) {
    for (const commit of repository.commits) {
      if (commit.receipts.length === 0) continue;

      commits.push({
        source: repository,
        commit,
        url: commitUrl(repository, commit.sha),
        title: `${repository.name} receipt for ${short(commit.sha)}`,
        body: renderCommitPage(repository, commit, fetchedAt),
      });
      for (const [index, receipt] of commit.receipts.entries()) {
        bundles.push({
          url: bundleUrl(repository, commit.sha, index + 1),
          json: receipt.bundleJson,
        });
      }
    }
  }

  const latest = commits.toSorted(
    (a, b) =>
      Date.parse(b.commit.committedAt) - Date.parse(a.commit.committedAt)
  )[0];

  return {
    /** The newest commit with a receipt, in any repository, for the home page. */
    latest: latest && {
      url: latest.url,
      name: latest.source.name,
      repositoryUrl: `https://github.com/${latest.source.repository}`,
      commitUrl: githubCommit(latest.source, latest.commit.sha),
      subject: latest.commit.subject,
      summary: receiptSummary(latest.commit),
    },
    index: renderIndexPage(data),
    repositories: data.repositories.map((repository) => ({
      url: repositoryUrl(repository),
      title: `${repository.name} change receipts`,
      name: repository.name,
      body: renderRepositoryPage(repository),
    })),
    commits,
    bundles,
  };
}
