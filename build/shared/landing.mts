/**
 * @file Building the commit message a pull request lands as.
 * @author The OpenINF Authors & Friends
 * @license MIT OR Apache-2.0 OR BlueOak-1.0.0
 * @module {type ES6Module} build/shared/landing
 *
 * Nothing here knows what a subject is supposed to look like. Composing a
 * landed message -- keeping every commit's words, gathering the trailers into
 * the one paragraph git reads, adding the pull request it came through -- is
 * the same job whatever house style a repository writes its subjects in, and
 * the repositories in this organization do not agree on that yet.
 */

import {
  CONTINUATION_LINE,
  linesOf,
  TRAILER_ORDER,
} from '@openinf/portal/build/commit-message';

/** One commit's message, split into the parts a landed message reuses. */
export type CommitParts = {
  subject: string;
  body: string[];
  trailers: string[];
};

const tokenOf = (line: string) => line.match(/^([A-Za-z][\w-]*):/)?.[1] ?? '';

/**
 * Splits a commit message into the parts a landed message reuses. Trailers
 * are lifted out wherever they were written, because a squashed message can
 * only have one trailer block and it has to be at the end.
 * @param {string} message One commit's whole message.
 * @returns {CommitParts} Its subject, its body, and the trailers it carried.
 */
export function partsOfMessage(message: string): CommitParts {
  const [subject = '', ...rest] = linesOf(message);
  const body: string[] = [];
  const trailers: string[] = [];

  // A folded trailer travels with the line it belongs to. Read on its own an
  // indented continuation carries no token, so it would be filed as body and
  // stranded there -- and `Co-authored-by:` folded over two lines would land
  // with the address left behind, which is attribution quietly lost.
  let inTrailer = false;

  for (const line of rest) {
    if (TRAILER_ORDER.includes(tokenOf(line))) {
      trailers.push(line);
      inTrailer = true;
    } else if (
      inTrailer &&
      CONTINUATION_LINE.test(line) &&
      line.trim() !== ''
    ) {
      trailers[trailers.length - 1] += `\n${line}`;
    } else {
      body.push(line);
      inTrailer = false;
    }
  }

  while (body.at(-1)?.trim() === '') body.pop();
  while (body.at(0)?.trim() === '') body.shift();

  return { subject, body, trailers };
}

/**
 * Builds the message a pull request should land as. One commit lands as
 * itself. Several land as one, every message kept whole so that nothing
 * written down is lost -- each subject becomes a heading in the body, the
 * first included, since a pull request title describes the whole and need not
 * be any single commit's subject.
 * @param {CommitParts[]} parts Each commit on the branch, oldest first.
 * @param {string} prUrl The pull request the commits are landing through.
 * @param {string[]} reviewedBy A `Reviewed-by:` line for each approval.
 * @returns {string} Everything below the subject line.
 */
export function composeLandingMessage(
  parts: CommitParts[],
  prUrl: string,
  reviewedBy: readonly string[] = []
) {
  const paragraphs =
    parts.length === 1
      ? (parts[0]?.body ?? [])
      : parts.flatMap((part, index) => [
          ...(index === 0 ? [] : ['']),
          part.subject,
          '',
          ...part.body,
        ]);

  const rank = (line: string) => TRAILER_ORDER.indexOf(tokenOf(line));
  const gathered = [
    ...new Set([
      ...parts.flatMap((part) => part.trailers),
      `PR-URL: ${prUrl}`,
      ...reviewedBy,
    ]),
  ].sort((one, other) => rank(one) - rank(other));

  // `Fixes:` says everything `Refs:` would about the same issue.
  const fixed = new Set(
    gathered
      .filter((line) => line.startsWith('Fixes:'))
      .map((line) => line.slice('Fixes:'.length).trim())
  );

  return [
    ...paragraphs,
    '',
    ...gathered.filter(
      (line) =>
        !(
          line.startsWith('Refs:') &&
          fixed.has(line.slice('Refs:'.length).trim())
        )
    ),
  ].join('\n');
}

/** One review left on a pull request, as GitHub reports it. */
export type Review = {
  login: string;
  /** `APPROVED`, `CHANGES_REQUESTED`, `COMMENTED`, `DISMISSED` or `PENDING`. */
  state: string;
  submittedAt: string;
  isBot?: boolean;
};

/** Where each person who reviewed a pull request finally stands on it. */
export type Reviewers = { approved: string[]; requestedChanges: string[] };

/**
 * Works out who approved a pull request and who still wants it changed, the
 * way nodejs/node's lander does. Each person counts once, by the last review
 * that took a side: approving after asking for changes withdraws the request,
 * and asking for changes after approving withdraws the approval. A comment
 * takes no side and changes nothing. GitHub marks a dismissed review itself
 * as `DISMISSED`, so it is skipped and whatever stance came before it stands.
 *
 * An approval is a second person vouching for the change, so the author's own
 * never counts, and nor does a bot's: a tool's verdict belongs in the record
 * of what checked the change, not in a trailer that speaks for a person.
 * @param {Review[]} reviews Every review on the pull request, in any order.
 * @param {string} author Who opened the pull request.
 * @param {(login: string) => boolean} entitled Whether someone's review
 *   counts, which is whether they could have landed the change themselves.
 * @returns {Reviewers} Their logins, in the order they first reviewed.
 */
export function reviewersOf(
  reviews: readonly Review[],
  author: string,
  entitled: (login: string) => boolean
): Reviewers {
  const latest = new Map<string, string>();
  const ordered = [...reviews].sort((one, other) =>
    one.submittedAt.localeCompare(other.submittedAt)
  );

  for (const review of ordered) {
    const login = review.login;

    if (
      login.toLowerCase() === author.toLowerCase() ||
      review.isBot === true ||
      login.endsWith('[bot]')
    ) {
      continue;
    }

    if (review.state === 'APPROVED' || review.state === 'CHANGES_REQUESTED') {
      latest.set(login, review.state);
    }
  }

  const counted = [...latest].filter(([login]) => entitled(login));

  return {
    approved: counted
      .filter(([, state]) => state === 'APPROVED')
      .map(([login]) => login),
    requestedChanges: counted
      .filter(([, state]) => state === 'CHANGES_REQUESTED')
      .map(([login]) => login),
  };
}

/** What a `Reviewed-by:` line needs to know about a person. */
export type Reviewer = {
  login: string;
  id: number;
  name?: string | null;
  email?: string | null;
};

/**
 * Writes the `Reviewed-by:` line for someone who approved. Most people keep
 * their address private, and GitHub gives each account a no-reply address
 * that still leads back to it, so that stands in when no other is public.
 * @param {Reviewer} reviewer Who approved.
 * @returns {string} The trailer line.
 */
export function reviewedByLine(reviewer: Reviewer) {
  const name = reviewer.name?.trim() || reviewer.login;
  const email =
    reviewer.email?.trim() ||
    `${reviewer.id}+${reviewer.login}@users.noreply.github.com`;

  return `Reviewed-by: ${name} <${email}>`;
}

/** What GitHub reports about one check run on a commit. */
export type CheckRun = {
  name: string;
  status: string;
  conclusion: string | null;
  detailsUrl?: string;
  startedAt?: string;
  /** The slug of the GitHub App that reported it. */
  app?: string;
  /** The headline it reported, such as `Review paused`. */
  title?: string | null;
};

/**
 * Says why an automated reviewer has not reviewed the commit being landed.
 * Its check passing is the only evidence: a reviewer that found nothing to
 * say leaves no review behind, and one that was paused or out of reviews for
 * the hour leaves a check that GitHub counts as skipped -- which is no
 * complaint to `checksVerdict`, and so, without this, no obstacle to landing
 * a change nobody read.
 * @param {CheckRun[]} all The check runs reported on the commit.
 * @param {string} app The reviewer's GitHub App slug, or empty for none.
 * @returns {string} The reason, or an empty string if there is none.
 */
export function aiReviewVerdict(all: readonly CheckRun[], app: string) {
  if (app === '') return '';

  const runs = all
    .filter((run) => run.app === app)
    .sort((one, other) =>
      (other.startedAt ?? '').localeCompare(one.startedAt ?? '')
    );
  const newest = runs[0];

  if (newest === undefined) return `${app} has not reviewed this commit`;

  if (newest.status !== 'completed') return `${app} is still reviewing it`;

  return newest.conclusion === 'success'
    ? ''
    : `${app} did not review this commit (${newest.title || newest.conclusion}); ask it for a review`;
}

export type ChangedFile = { path: string; status: string };

export type Push = { login: string; after: string };

export type GeneratedRelease = {
  author: string;
  head: string;
  ownBranch: boolean;
  changedFiles: number;
  files: readonly ChangedFile[];
  pushes: readonly Push[];
  existing: readonly string[];
};

const RELEASE = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/;

/**
 * Says why a pull request may not land without the automated review.
 *
 * A generated release may, because the reviewer turns away anything a bot
 * opens. Skipping a review is only safe while nobody can put anything else
 * into the gap, so no condition trusts what the pull request says of itself:
 * a login ending in `[bot]` cannot be registered, and a push carries the
 * account GitHub authenticated, while the author of a commit is whatever its
 * writer typed. New Markdown and JSON are nothing a build would run.
 * @param {GeneratedRelease} change What GitHub reports about it.
 * @param {string} app The login of the app that brings releases.
 * @param {string} directory Where releases are kept, one directory each.
 * @returns {string} The reason, or an empty string if it may.
 */
export function generatedReleaseVerdict(
  change: GeneratedRelease,
  app: string,
  directory: string
) {
  if (app === '' || directory === '') return 'no app may bring one here';

  if (!app.endsWith('[bot]')) return `${app} is not an app`;

  if (change.author !== app) return `${app} did not open it`;

  if (!change.ownBranch) return 'its branch is in another repository';

  const stranger = change.pushes.find((push) => push.login !== app);

  if (stranger !== undefined) {
    return `${stranger.login || 'someone unknown'} pushed to its branch`;
  }

  if (!change.pushes.some((push) => push.after === change.head)) {
    return `GitHub has no record of ${app} pushing this commit`;
  }

  // GitHub lists no more than 3000 files, so the list can be incomplete.
  if (
    change.files.length === 0 ||
    change.files.length !== change.changedFiles
  ) {
    return `it changes ${change.changedFiles} files and GitHub listed ${change.files.length}`;
  }

  const releases = new Set<string>();

  for (const { path, status } of change.files) {
    if (status !== 'added') return `${path} is ${status}, not added`;

    const [release = '', ...rest] = path.startsWith(`${directory}/`)
      ? path.slice(directory.length + 1).split('/')
      : [];

    if (
      !RELEASE.test(release) ||
      rest.length === 0 ||
      !/\.(?:json|md)$/.test(path)
    ) {
      return `${path} is not a release's Markdown or JSON`;
    }

    releases.add(release);
  }

  const [release = ''] = releases;

  if (releases.size > 1) return 'it adds more than one release';

  return change.existing.includes(release)
    ? `${directory}/${release} already exists`
    : '';
}

/** What GitHub reports about one commit status, which is the older kind. */
export type CommitStatus = { context: string; state: string };

/**
 * Says why the checks on a commit are not a reason to land it. Anything still
 * running counts against it: a label applied while a check was in flight says
 * nothing about how that check turned out. Neutral and skipped do not count
 * against it, since neither is a complaint.
 *
 * The queue is itself a check, and none of its runs count -- neither the one
 * doing the asking, which cannot finish until it stops waiting, nor any run
 * before it. A refusal exits non-zero and so leaves a failed check of its own
 * behind, and counting that would let the first refusal decide every later
 * one: label a pull request while a check is in flight, and the queue would
 * go on citing its own complaint for as long as the branch sat at that commit.
 * @param {CheckRun[]} all The check runs reported on the commit.
 * @param {CommitStatus[]} statuses The commit statuses reported on it.
 * @param {string} ownRunId The workflow run doing the asking, if it is one.
 * @param {string} ownCheckName What the queue reports as, if it knows.
 * @param {string[]} requiredChecks Check runs that must have reported.
 * @returns {string} The reason, or an empty string if there is none.
 */
export function checksVerdict(
  all: CheckRun[],
  statuses: CommitStatus[],
  ownRunId = '',
  ownCheckName = '',
  requiredChecks: readonly string[] = []
) {
  const isOwn = (run: CheckRun) =>
    (ownRunId !== '' &&
      (run.detailsUrl ?? '').includes(`/actions/runs/${ownRunId}/`)) ||
    (ownCheckName !== '' && run.name === ownCheckName);
  // A workflow that cancels superseded runs leaves the cancelled one on the
  // commit beside the run that replaced it. Both carry the same name, and
  // only the newest says how that check turned out.
  const newest = new Map<string, CheckRun>();
  for (const run of all.filter((run) => !isOwn(run))) {
    const seen = newest.get(run.name);
    if (seen === undefined || (run.startedAt ?? '') >= (seen.startedAt ?? '')) {
      newest.set(run.name, run);
    }
  }

  const runs = [...newest.values()];

  // A gate that has not reported is not a gate that passed. GitHub creates a
  // check run when the workflow starts, not when the pull request opens, so
  // between a third-party status answering in seconds and this repository's
  // own workflows appearing there is a window where the only honest answer is
  // that nothing has been checked yet.
  const missing = requiredChecks.filter((name) => !newest.has(name));

  if (missing.length > 0) {
    return `these have not reported: ${missing.sort().join(', ')}`;
  }

  // And an empty answer is not a passing answer, whatever is required.
  if (runs.length === 0 && statuses.length === 0) {
    return 'GitHub reported no checks';
  }

  const pending = [
    ...runs.filter((run) => run.status !== 'completed').map((run) => run.name),
    ...statuses
      .filter((status) => status.state === 'pending')
      .map((status) => status.context),
  ];

  if (pending.length > 0) {
    return `these have not finished: ${pending.sort().join(', ')}`;
  }

  const failed = [
    ...runs
      .filter(
        (run) =>
          run.conclusion !== null &&
          !['success', 'neutral', 'skipped'].includes(run.conclusion)
      )
      .map((run) => run.name),
    ...statuses
      .filter((status) => !['success', 'pending'].includes(status.state))
      .map((status) => status.context),
  ];

  return failed.length > 0
    ? `these did not pass: ${failed.sort().join(', ')}`
    : '';
}
