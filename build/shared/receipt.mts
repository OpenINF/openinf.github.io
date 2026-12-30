/**
 * @file The change receipt: a record of how a commit came to land.
 * @author The OpenINF Authors & Friends
 * @license MIT OR Apache-2.0 OR BlueOak-1.0.0
 * @module {type ES6Module} build/shared/receipt
 *
 * A commit says who wrote it and, in its trailers, who helped. It does not
 * say what checked it, who reviewed it or who asked for it to land, and its
 * trailers are only ever what somebody typed. A receipt writes those facts
 * down as GitHub reported them once the commit had landed, so they can be
 * signed and checked later by anyone, without trusting whoever kept them.
 *
 * Nothing here reaches the network, and the only thing it runs is git. The task that runs after a merge asks
 * GitHub, and this turns the answers into the record, so the record can be
 * tested without a repository to ask.
 */

import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { linesOf } from '@openinf/portal/build/commit-message';
import {
  type CheckRun,
  type CommitStatus,
  checksVerdict,
} from '@openinf/portal/build/landing';

/**
 * What the predicate is. A verifier asks for this type by name, so a change
 * to what the record means is a new version here, never an edit in place.
 */
export const RECEIPT_PREDICATE_TYPE =
  'https://open.inf.is/receipts/change/v0.2';

/** A commit object, read from what `git cat-file commit` prints. */
export type CommitObject = {
  tree: string;
  parents: string[];
  author: string;
  committer: string;
  message: string;
};

/**
 * Reads a commit object. Headers run until the first empty line, and a
 * header that continues onto the next line does so with a leading space,
 * which is how a signature is stored; the message is everything after.
 * @param {string} raw What `git cat-file commit` printed.
 * @returns {CommitObject} The headers a receipt records, and the message.
 */
export function parseCommitObject(raw: string): CommitObject {
  const end = raw.indexOf('\n\n');
  const head = end === -1 ? raw : raw.slice(0, end);
  const message = end === -1 ? '' : raw.slice(end + 2);
  const found: CommitObject = {
    tree: '',
    parents: [],
    author: '',
    committer: '',
    message,
  };

  for (const line of head.split('\n')) {
    if (line.startsWith(' ')) continue;

    const space = line.indexOf(' ');
    const key = line.slice(0, space);
    const value = line.slice(space + 1);

    if (key === 'tree') found.tree = value;
    else if (key === 'parent') found.parents.push(value);
    else if (key === 'author') found.author = withoutTime(value);
    else if (key === 'committer') found.committer = withoutTime(value);
  }

  return found;
}

/**
 * Drops the timestamp git keeps after a name and address. The record keeps
 * who, and the commit itself, which the receipt is bound to, keeps when.
 * Cut at the last `>` rather than matched with a pattern: the line comes
 * from whoever wrote the commit, and a pattern with a run of spaces in it
 * takes time growing with the square of a long enough run.
 * @param {string} ident `Name <email> 1700000000 +0000`.
 * @returns {string} `Name <email>`.
 */
const withoutTime = (ident: string) => {
  const close = ident.lastIndexOf('>');

  return close === -1 ? ident : ident.slice(0, close + 1);
};

/**
 * The digest a receipt is bound to. In-toto subjects and Sigstore want
 * SHA-256, and a repository's commit names are SHA-1, so the subject is the
 * commit object itself, hashed again. Anyone holding a clone gets the same
 * bytes back with `git cat-file commit <sha>`, and since the object names its
 * tree and parents, it pins the whole history the commit stands on.
 * @param {Uint8Array} raw The commit object, byte for byte.
 * @returns {string} Its SHA-256, in hex.
 */
export function commitObjectDigest(raw: Uint8Array) {
  return createHash('sha256').update(raw).digest('hex');
}

/**
 * Reads a commit message's trailers the way git does, by asking git. What a
 * receipt says a commit declares has to be what git reads in it, whatever
 * house style the message was or was not written in; a folded trailer comes
 * back as one line, as `--parse` prints it.
 * @param {string} message The commit message, without its headers.
 * @returns {string[]} One line per trailer, in the order written.
 */
export function gitTrailers(message: string) {
  return execFileSync('git', ['interpret-trailers', '--parse'], {
    input: message,
    encoding: 'utf8',
  })
    .split('\n')
    .filter((line) => line.trim() !== '');
}

/** A trailer, split at its first colon. */
export type Trailer = { token: string; value: string };

/** One review on the pull request, as GitHub reported it. */
export type ReviewFact = {
  id: number;
  login: string;
  state: string;
  commitId: string;
  submittedAt: string;
  /** Whether the review says anything in its own text. */
  hasBody: boolean;
};

/** One inline comment on the pull request, by the review it came in. */
export type ReviewCommentFact = {
  review: number;
  /** Whether it answers an earlier comment rather than starting a thread. */
  reply: boolean;
};

/**
 * Says whether a review is only replies. GitHub files each answer in an
 * inline thread as a review of its own, a commented one with no text, so a
 * long conversation would read as dozens of reviews nobody gave.
 * @param {ReviewFact} review The review.
 * @param {ReviewCommentFact[]} comments Every inline comment on the pull request.
 * @returns {boolean} True when the review has no text of its own and every
 *   inline comment in it, of which there is at least one, is a reply.
 */
export const isReplyOnly = (
  review: ReviewFact,
  comments: ReviewCommentFact[]
) => {
  if (review.state !== 'COMMENTED' || review.hasBody) return false;
  const own = comments.filter((comment) => comment.review === review.id);
  return own.length > 0 && own.every((comment) => comment.reply);
};

/** A check run on the commit that was reviewed. */
export type CheckFact = {
  /** GitHub's id for the run, which only ever grows. */
  id: number;
  name: string;
  app: string;
  status: string;
  conclusion: string | null;
  url: string;
  startedAt: string | null;
  completedAt: string | null;
};

/** What GitHub said about the pull request the commit landed through. */
export type PullRequestFact = {
  number: number;
  url: string;
  title: string;
  author: string;
  baseRef: string;
  headSha: string;
  /** The tree SHA of `headSha`, or null when GitHub gave none. */
  headTree?: string | null | undefined;
  mergedAt: string;
  mergedBy: string;
  /** Who applied the commit queue label last before it merged. */
  landingRequestedBy: string | null;
};

/** Everything the task gathered, before it becomes a predicate. */
export type ReceiptInputs = {
  repository: string;
  sha: string;
  commit: CommitObject;
  pullRequest: PullRequestFact | null;
  checks: CheckFact[];
  statuses: CommitStatus[];
  reviews: ReviewFact[];
  reviewComments: ReviewCommentFact[];
  /**
   * The trailers as `git interpret-trailers --parse` reads them, one line
   * each. Asked of git itself, because what a receipt says the commit
   * declares has to be what git reads in it, whatever house style the
   * message was or was not written in.
   */
  trailers: string[];
  /**
   * The automated reviewer's check, as the GitHub App that reports it and the
   * name of the run that says it reviewed the commit; null for none. Both,
   * because one app can report several checks -- a security scan beside the
   * review -- and only the review's own run says whether a review happened.
   */
  aiReviewCheck: { app: string; name: string } | null;
  /**
   * The commit queue's own check, as app and name; null for none. It runs on
   * the pull request head too, and the push that starts the receipt can come
   * while it is still running, so the verdict leaves it out, as the queue
   * does itself. Its run is still listed with the others.
   */
  queueCheck: { app: string; name: string } | null;
  observedAt: string;
};

/**
 * Splits trailer lines into tokens and values, the way git does.
 * @param {string[]} lines Trailer lines, folded ones already joined.
 * @returns {Trailer[]} Each trailer, in the order written.
 */
const splitTrailers = (lines: string[]): Trailer[] =>
  lines.map((line) => {
    const colon = line.indexOf(':');

    return {
      token: line.slice(0, colon).trim(),
      value: line.slice(colon + 1).trim(),
    };
  });

/**
 * Picks the newest run of each check. A re-run stays on a commit beside the
 * run it replaced, and only the newest says how the check turned out. Newest
 * means started last: an older run can finish after the one that replaced
 * it, and going by when each finished would let it win. Two runs started in
 * the same second are told apart by id, which GitHub hands out in order, so
 * the answer never depends on the order the runs were listed in. A run with
 * no start time -- one still queued, or cancelled before it started -- wins
 * only when GitHub created it after every run that did start, which its
 * higher id says: a queued re-run outranks the run it replaces, and a run
 * cancelled before it started never outranks a later one that did. The
 * pick is made from the whole set of runs, never pair by pair, so the order
 * they were listed in cannot change it.
 * @param {CheckFact[]} checks Every run reported.
 * @returns {CheckFact[]} One per app and name, sorted by name.
 */
const newestChecks = (checks: CheckFact[]) => {
  const groups = new Map<string, CheckFact[]>();

  for (const check of checks) {
    const key = `${check.app}\u0000${check.name}`;
    groups.set(key, [...(groups.get(key) ?? []), check]);
  }

  const latest = (
    runs: CheckFact[],
    isNewer: (one: CheckFact, other: CheckFact) => boolean
  ) =>
    runs.reduce<CheckFact | undefined>(
      (seen, run) => (seen === undefined || isNewer(run, seen) ? run : seen),
      undefined
    );
  const newest = new Map<string, CheckFact>();

  for (const [key, runs] of groups) {
    const started = latest(
      runs.filter((run) => run.startedAt !== null),
      (one, other) =>
        one.startedAt === other.startedAt
          ? one.id > other.id
          : (one.startedAt ?? '') > (other.startedAt ?? '')
    );
    const lastCreatedStarted = Math.max(
      -1,
      ...runs.filter((run) => run.startedAt !== null).map((run) => run.id)
    );
    const notStarted = latest(
      runs.filter(
        (run) => run.startedAt === null && run.id > lastCreatedStarted
      ),
      (one, other) => one.id > other.id
    );
    const pick = notStarted ?? started;

    if (pick !== undefined) newest.set(key, pick);
  }

  return [...newest.values()].sort(
    (one, other) =>
      one.name.localeCompare(other.name) || one.app.localeCompare(other.app)
  );
};

/**
 * Builds the predicate of a change receipt.
 *
 * The record keeps two kinds of fact apart. What GitHub reported -- the pull
 * request, its checks and its reviews -- was read by the workflow that signs
 * the receipt, so the signature vouches that GitHub said it. What the commit
 * message says, `Assisted-by:` above all, is only what its author declared:
 * it goes under `declared`, so nobody mistakes a copy of a claim for proof
 * of it.
 * @param {ReceiptInputs} inputs What the task gathered.
 * @returns {object} The predicate, ready to be serialized.
 */
export function changeReceipt(inputs: ReceiptInputs) {
  const { commit, pullRequest } = inputs;
  const checks = newestChecks(inputs.checks);
  const verdict = checksVerdict(
    checks.map(
      (check): CheckRun => ({
        // Two apps can report checks with the same name, and the verdict
        // keeps one run per name: qualified, one app's success can never
        // stand in for another's failure.
        name: `${check.app}/${check.name}`,
        status: check.status,
        conclusion: check.conclusion,
      })
    ),
    inputs.statuses,
    '',
    inputs.queueCheck === null
      ? ''
      : `${inputs.queueCheck.app}/${inputs.queueCheck.name}`
  );
  const wanted = inputs.aiReviewCheck;
  const aiReview =
    wanted === null
      ? null
      : (checks.find(
          (check) => check.app === wanted.app && check.name === wanted.name
        ) ?? null);
  const reviews = inputs.reviews
    .filter((review) => !isReplyOnly(review, inputs.reviewComments))
    .sort((one, other) => one.submittedAt.localeCompare(other.submittedAt));

  const headTree =
    pullRequest !== null &&
    typeof pullRequest.headTree === 'string' &&
    pullRequest.headTree !== ''
      ? pullRequest.headTree
      : null;
  const treeMatched =
    headTree === null || commit.tree === '' ? null : headTree === commit.tree;

  return {
    repository: inputs.repository,
    commit: {
      sha: inputs.sha,
      tree: commit.tree,
      parents: commit.parents,
      author: commit.author,
      committer: commit.committer,
      subject: linesOf(commit.message)[0] ?? '',
    },
    pullRequest: pullRequest === null ? null : { ...pullRequest, headTree },
    checks: {
      // The commit that was checked is the one the pull request ended at,
      // not the squash that landed, which no check ever ran on.
      sha: pullRequest?.headSha ?? null,
      // When the PR head and the landed commit share the same tree, the
      // exact code that passed checks is the code that landed.
      treeMatched,
      passed: pullRequest !== null && verdict === '',
      reason: pullRequest === null ? 'no pull request' : verdict,
      // Spelt out field by field, so the record reads the same whichever
      // order the answers arrived in.
      runs: checks.map((check) => ({
        id: check.id,
        name: check.name,
        app: check.app,
        status: check.status,
        conclusion: check.conclusion,
        url: check.url,
        startedAt: check.startedAt,
        completedAt: check.completedAt,
      })),
      statuses: [...inputs.statuses].sort((one, other) =>
        one.context.localeCompare(other.context)
      ),
    },
    aiReview: aiReview && {
      reviewer: wanted?.app ?? '',
      check: wanted?.name ?? '',
      conclusion: aiReview.conclusion,
      completedAt: aiReview.completedAt,
      url: aiReview.url,
    },
    reviews: reviews.map((review) => ({
      login: review.login,
      state: review.state,
      commitId: review.commitId,
      submittedAt: review.submittedAt,
      // On the commit the pull request ended at, the one its checks ran on;
      // never the squash that landed, which nobody reviewed as such.
      onPullRequestHead: review.commitId === pullRequest?.headSha,
    })),
    declared: {
      trailers: splitTrailers(inputs.trailers),
    },
    observedAt: inputs.observedAt,
  };
}
