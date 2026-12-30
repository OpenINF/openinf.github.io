/**
 * @file Gather what GitHub knows about a landed commit into a change receipt.
 * @author The OpenINF Authors & Friends
 * @license MIT OR Apache-2.0 OR BlueOak-1.0.0
 * @module {type ES6Module} build/tasks/build-change-receipt
 *
 * Run as
 * `GITHUB_REPOSITORY=owner/name node build/tasks/build-change-receipt.mts <sha> <directory>`
 * in a clone that has the commit, with `gh` signed in to an account that can
 * read the repository. Writes the commit object the receipt is bound
 * to as `commit`, and the predicate as `predicate.json`, into the directory.
 * Under GitHub Actions it also hands the subject's name and digest to the
 * step that signs it. Nothing here signs anything: signing is the workflow's
 * job, with an identity this file never holds.
 *
 * Optional, each an app and a check name: `RECEIPT_AI_REVIEW_APP` and
 * `RECEIPT_AI_REVIEW_CHECK` name the automated reviewer's review check, and
 * `RECEIPT_QUEUE_APP` and `RECEIPT_QUEUE_CHECK` the commit queue's own check,
 * which the verdict leaves out. `RECEIPT_QUEUE_LABEL` is the label that asks
 * the queue to land a pull request.
 */

import { execFileSync } from 'node:child_process';
import { appendFileSync } from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import { join as pathJoin } from 'node:path';
import type { CommitStatus } from '@openinf/portal/build/landing';
import {
  type CheckFact,
  changeReceipt,
  commitObjectDigest,
  gitTrailers,
  type PullRequestFact,
  parseCommitObject,
  type ReviewCommentFact,
  type ReviewFact,
} from '@openinf/portal/build/receipt';

const [sha = '', directory = ''] = process.argv.slice(2);

const repository = process.env.GITHUB_REPOSITORY ?? '';
const queueLabel = process.env.RECEIPT_QUEUE_LABEL ?? '';
const aiReviewApp = process.env.RECEIPT_AI_REVIEW_APP ?? '';
const aiReviewName = process.env.RECEIPT_AI_REVIEW_CHECK ?? '';
const queueApp = process.env.RECEIPT_QUEUE_APP ?? '';
const queueName = process.env.RECEIPT_QUEUE_CHECK ?? '';

/**
 * Runs `gh api`, trying a second time before giving up. Everything here is
 * a read, so a 502 or a throttled request is safe to repeat.
 * @param {...string} args What to pass after `gh api`.
 * @returns {string} What it printed.
 */
const api = (...args: string[]) => {
  const run = () =>
    execFileSync('gh', ['api', ...args], {
      encoding: 'utf8',
      maxBuffer: 1 << 26,
    });

  try {
    return run();
  } catch {
    return run();
  }
};

/**
 * Reads one object, renamed by a jq filter into the names used here.
 * @param {string} path The endpoint.
 * @param {string} filter A jq filter producing one object.
 * @returns {T} The object.
 */
const one = <T,>(path: string, filter: string) =>
  JSON.parse(api(path, '--jq', filter)) as T;

/**
 * Reads every item of a list, every page of it. `--jq` beside `--paginate`
 * filters each page on its own, so the filter prints one item a line and the
 * lines are read back one at a time: an array per page would print several
 * arrays in a row, which is not one JSON document.
 * @param {string} path The endpoint, without a query string.
 * @param {string} filter A jq filter printing one object per item.
 * @param {string} query Anything to ask beside the page size.
 * @returns {T[]} The items, in the order GitHub gave them.
 */
const list = <T,>(path: string, filter: string, query = '') =>
  api('--paginate', `${path}?per_page=100${query}`, '--jq', filter)
    .split('\n')
    .filter((line) => line.trim() !== '')
    .map((line) => JSON.parse(line) as T);

/** What this task needs to know about a pull request. */
type Pull = {
  number: number;
  url: string;
  title: string;
  author: string;
  baseRef: string;
  headSha: string;
  mergedAt: string | null;
  mergeCommitSha: string | null;
  mergedBy: string | null;
};

const PULL_FILTER =
  '{number, url: .html_url, title, author: .user.login, baseRef: .base.ref, headSha: .head.sha, mergedAt: .merged_at, mergeCommitSha: .merge_commit_sha, mergedBy: .merged_by.login}';

/**
 * Finds the pull request this commit landed as. GitHub lists every pull
 * request that contains a commit, and a commit on the default branch is
 * contained in many, so only the one whose merge made this very commit
 * counts. A commit pushed straight to the branch has none.
 * @returns {Pull | null} The pull request, or null.
 */
const landedThrough = () => {
  const found = list<Pull>(
    `repos/${repository}/commits/${sha}/pulls`,
    `.[] | ${PULL_FILTER}`
  ).find((pull) => pull.mergedAt !== null && pull.mergeCommitSha === sha);

  // The list leaves out who merged it, so the pull request is read again.
  return found === undefined
    ? null
    : one<Pull>(`repos/${repository}/pulls/${found.number}`, PULL_FILTER);
};

/**
 * Says who asked for the pull request to land: whoever applied the queue
 * label last before it merged. The app that performs the merge is only the
 * hands; the label is the decision.
 * @param {Pull} pull The merged pull request.
 * @returns {string | null} Their login, or null if the label was never used.
 */
const landingRequestedBy = (pull: Pull) => {
  if (queueLabel === '') return null;

  const labelled = list<{ at: string; actor: string | null }>(
    `repos/${repository}/issues/${pull.number}/events`,
    `.[] | select(.event == "labeled" and .label.name == ${JSON.stringify(queueLabel)}) | {at: .created_at, actor: .actor.login}`
  )
    .filter((event) => event.at <= (pull.mergedAt ?? ''))
    .sort((first, second) => first.at.localeCompare(second.at));

  return labelled.at(-1)?.actor ?? null;
};

try {
  if (!/^[\da-f]{40}$/.test(sha) || directory === '' || repository === '') {
    throw new Error(
      'usage: GITHUB_REPOSITORY=owner/name node build-change-receipt.mts <40-hex sha> <directory>'
    );
  }

  // An annotated tag on `live` passes the workflow's ancestry check, and
  // `git cat-file commit` would quietly peel it to the commit it names --
  // a receipt for one object, asked of GitHub under another's name.
  const type = execFileSync('git', ['cat-file', '-t', sha], {
    encoding: 'utf8',
  }).trim();

  if (type !== 'commit') throw new Error(`${sha} is a ${type}, not a commit`);

  const raw = execFileSync('git', ['cat-file', 'commit', sha]);
  const commit = parseCommitObject(raw.toString('utf8'));
  const trailers = gitTrailers(commit.message);
  const pull = landedThrough();

  let pullRequest: PullRequestFact | null = null;
  let checks: CheckFact[] = [];
  let statuses: CommitStatus[] = [];
  let reviews: ReviewFact[] = [];
  let reviewComments: ReviewCommentFact[] = [];

  if (pull !== null) {
    const head = pull.headSha;
    // GitHub's pull request object omits the head commit's tree SHA, so read
    // it from git/commits. Returning an object keeps `one` parsing valid JSON.
    const headTree = one<{ sha: string | null }>(
      `repos/${repository}/git/commits/${head}`,
      '{sha: (.tree.sha // null)}'
    ).sha;

    pullRequest = {
      number: pull.number,
      url: pull.url,
      title: pull.title,
      author: pull.author,
      baseRef: pull.baseRef,
      headSha: head,
      headTree,
      mergedAt: pull.mergedAt ?? '',
      mergedBy: pull.mergedBy ?? '',
      landingRequestedBy: landingRequestedBy(pull),
    };

    // Every run, not GitHub's default of the latest by completion: a run
    // that finished after the one replacing it would hide the replacement.
    checks = list<CheckFact>(
      `repos/${repository}/commits/${head}/check-runs`,
      '.check_runs[] | {id, name, app: (.app.slug // ""), status, conclusion, url: (.html_url // ""), startedAt: .started_at, completedAt: .completed_at}',
      '&filter=all'
    );

    // The combined status keeps only the newest of each context, and pages
    // like any other list: a failure past the first hundred still counts.
    statuses = list<CommitStatus>(
      `repos/${repository}/commits/${head}/status`,
      '.statuses[] | {context, state}'
    );

    // A pending review is a draft nobody else can see yet.
    reviews = list<ReviewFact>(
      `repos/${repository}/pulls/${pull.number}/reviews`,
      '.[] | select(.state != "PENDING") | {id, login: (.user.login // "ghost"), state, commitId: (.commit_id // ""), submittedAt: (.submitted_at // ""), hasBody: ((.body // "") | test("\\\\S"))}'
    );
    reviewComments = list<ReviewCommentFact>(
      `repos/${repository}/pulls/${pull.number}/comments`,
      '.[] | {review: .pull_request_review_id, reply: (.in_reply_to_id != null)}'
    );
  }

  const predicate = changeReceipt({
    repository,
    sha,
    commit,
    pullRequest,
    checks,
    statuses,
    reviews,
    reviewComments,
    trailers,
    aiReviewCheck:
      aiReviewApp === '' || aiReviewName === ''
        ? null
        : { app: aiReviewApp, name: aiReviewName },
    queueCheck:
      queueApp === '' || queueName === ''
        ? null
        : { app: queueApp, name: queueName },
    observedAt: new Date().toISOString(),
  });
  const digest = commitObjectDigest(raw);
  const name = `https://github.com/${repository}/commit/${sha}`;

  await mkdir(directory, { recursive: true });
  await writeFile(pathJoin(directory, 'commit'), raw);
  await writeFile(
    pathJoin(directory, 'predicate.json'),
    `${JSON.stringify(predicate, null, 2)}\n`
  );

  if (process.env.GITHUB_OUTPUT !== undefined) {
    appendFileSync(
      process.env.GITHUB_OUTPUT,
      `subject-name=${name}\nsubject-digest=sha256:${digest}\n`
    );
  }

  console.log(`${name}\nsha256:${digest}`);
  console.log(
    pullRequest === null
      ? 'Landed without a pull request.'
      : `Landed through #${pullRequest.number}; checks ${predicate.checks.passed ? 'passed' : `did not pass: ${predicate.checks.reason}`}.`
  );
} catch (error) {
  console.error(
    `Could not build a receipt for ${sha}: ${error instanceof Error ? error.message.split('\n')[0] : String(error)}`
  );
  process.exitCode = 1;
}
