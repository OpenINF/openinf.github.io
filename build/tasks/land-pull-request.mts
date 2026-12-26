/**
 * @file Land a pull request as one commit, with a message worth keeping.
 * @author The OpenINF Authors & Friends
 * @license MIT OR Apache-2.0 OR BlueOak-1.0.0
 * @module {type ES6Module} build/tasks/land-pull-request
 *
 * Run as `nps land <number>`, or `nps "land <number> --dry-run"` to see the
 * message without landing anything. Squash merging through the GitHub user
 * interface would take the pull request body, or nothing, and leave the
 * trailers where git cannot read them; this builds the message instead, holds
 * it to the same rules a commit answers to, and only then merges.
 */

import { execFileSync } from 'node:child_process';
import { validateCommitMessage } from '@openinf/portal/build/commit-message';
import {
  aiReviewVerdict,
  type ChangedFile,
  type CheckRun,
  checksVerdict,
  composeLandingMessage,
  generatedReleaseVerdict,
  type Push,
  partsOfMessage,
  type Review,
  type Reviewer,
  type Reviewers,
  reviewedByLine,
  reviewersOf,
} from '@openinf/portal/build/landing';

/** What this task needs to know about a pull request. */
type PullRequest = {
  title: string;
  author: string;
  base: string;
  head: string;
  headRef: string;
  headRepository: string;
  changedFiles: number;
  state: string;
  draft: boolean;
  mergeableState: string;
};

const [number, ...flags] = process.argv.slice(2);
const dryRun = flags.includes('--dry-run');

const run = (command: string, args: string[]) =>
  execFileSync(command, args, { encoding: 'utf8', maxBuffer: 1 << 24 }).trim();

/**
 * Runs `gh`, and tries a second time before giving up. A read that fails
 * because GitHub returned a 502 or throttled the request is not a reason to
 * refuse to land, and it happens often enough to have happened here: an
 * earlier version crashed on one and worked when run again unchanged.
 * @param {...string} args What to pass to `gh`.
 * @returns {string} Its output.
 */
const gh = (...args: string[]) => {
  try {
    return run('gh', args);
  } catch (first) {
    // A merge is not safe to repeat blindly: if the first attempt reached
    // GitHub, the second would report an already-merged pull request as a
    // failure. Reads are.
    if (args.includes('PUT')) throw first;

    return run('gh', args);
  }
};

const git = (...args: string[]) => run('git', args);

/**
 * Works something out once, the first time it is wanted. Asked for at the top
 * of the file instead, these would run before anything could catch them
 * failing, and a broken `gh` would print a stack trace rather than a reason.
 * @param {() => T} work How to find the answer.
 * @returns {() => T} A function returning it, computed at most once.
 */
const once = <T,>(work: () => T) => {
  let answer: T | undefined;

  return () => {
    answer ??= work();

    return answer;
  };
};

// Nothing here names a repository. A workflow sets GITHUB_REPOSITORY, and a
// terminal has a remote to read it from, so a copy of this file lands in
// another repository without being edited first.
const repository = once(
  () =>
    process.env.GITHUB_REPOSITORY ??
    git('remote', 'get-url', 'origin').match(
      /github\.com[/:](?<repo>[^/]+\/[^/]+?)(?:\.git)?$/
    )?.groups?.repo ??
    ''
);

const defaultBranch = once(() =>
  gh('api', `repos/${repository()}`, '--jq', '.default_branch')
);

/** Who is asking for this to land: the labeller, or whoever is at the keyboard. */
const actor = once(
  () => process.env.LAND_ACTOR ?? gh('api', 'user', '--jq', '.login')
);

/**
 * Reads the pull request, waiting for GitHub to work out whether it merges.
 * The answer is `unknown` for a moment after anything lands on the base, and
 * acting on that would be acting on a stale one.
 * @param {string} pull The pull request number.
 * @returns {Promise<PullRequest>} The fields this task needs.
 */
const readPull = async (pull: string): Promise<PullRequest> => {
  const fetchPull = () =>
    JSON.parse(
      gh(
        'api',
        `repos/${repository()}/pulls/${pull}`,
        '--jq',
        '{title, author: .user.login, base: .base.ref, head: .head.sha, headRef: .head.ref, headRepository: (.head.repo.full_name // ""), changedFiles: .changed_files, state, draft, mergeableState: .mergeable_state}'
      )
    );
  let found = fetchPull();

  // Only an open pull request is worth waiting on. A closed one reports
  // `unknown` for ever, and waiting twenty seconds to say so helps nobody.
  for (
    let attempt = 0;
    attempt < 10 &&
    found.state === 'open' &&
    !found.draft &&
    found.mergeableState === 'unknown';
    attempt += 1
  ) {
    await new Promise((resolve) => setTimeout(resolve, 2000));
    found = fetchPull();
  }

  return found;
};

/**
 * Reads every page of a list from the API.
 * @param {string} path The endpoint.
 * @param {string} filter A `--jq` filter printing one object per entry.
 * @returns {T[]} The entries.
 */
const list = <T,>(path: string, filter: string): T[] =>
  gh('api', '--paginate', path, '--jq', filter)
    .split('\n')
    .filter((line) => line.trim() !== '')
    .map((line) => JSON.parse(line));

/**
 * Says why a pull request is not a generated release.
 * @param {string} pull The pull request number.
 * @param {PullRequest} found What GitHub reports about it.
 * @returns {string} The reason, or an empty string if it is one.
 */
const generatedRefuses = (pull: string, found: PullRequest) => {
  const app = process.env.LAND_GENERATED_BY ?? '';
  const directory = process.env.LAND_GENERATED_PATH ?? '';
  const ref = `refs/heads/${found.headRef}`;

  return generatedReleaseVerdict(
    {
      author: found.author,
      head: found.head,
      ownBranch: found.headRepository === repository(),
      changedFiles: found.changedFiles,
      files: list<ChangedFile>(
        `repos/${repository()}/pulls/${pull}/files?per_page=100`,
        '.[] | {path: .filename, status}'
      ),
      // The queue's own app deletes a branch it has landed, which would
      // otherwise count as somebody else's push.
      pushes: list<Push & { ref: string }>(
        `repos/${repository()}/activity?per_page=100&ref=${encodeURIComponent(ref)}`,
        '.[] | select(.activity_type != "branch_deletion") | {ref, login: (.actor.login // ""), after}'
      ).filter((push) => push.ref === ref),
      existing: list<{ name: string }>(
        `repos/${repository()}/contents/${directory}?ref=${encodeURIComponent(found.base)}`,
        '.[] | {name}'
      ).map((entry) => entry.name),
    },
    app,
    directory
  );
};

/**
 * Fetches what GitHub reports about a commit, and asks whether it is a reason
 * to land. Both kinds are read: some services on this repository still report
 * the older commit statuses rather than check runs. The automated reviewer
 * named by LAND_AI_REVIEWER, if any, must have reviewed this very commit,
 * unless it is a generated release.
 * @param {string} pull The pull request number.
 * @param {PullRequest} found What GitHub reports about it.
 * @returns {string} The reason not to land, or an empty string if there is none.
 */
const checksRefuse = (pull: string, found: PullRequest) => {
  const sha = found.head;
  // Every page, one run a line: a commit can carry more than a hundred check
  // runs, and the reviewer's might be on the second page.
  const runs: CheckRun[] = gh(
    'api',
    '--paginate',
    `repos/${repository()}/commits/${sha}/check-runs?per_page=100`,
    '--jq',
    '.check_runs[] | {name, status, conclusion, detailsUrl: .details_url, startedAt: .started_at, app: .app.slug, title: .output.title}'
  )
    .split('\n')
    .filter((line) => line.trim() !== '')
    .map((line) => JSON.parse(line));
  const checks = checksVerdict(
    runs,
    JSON.parse(
      gh(
        'api',
        `repos/${repository()}/commits/${sha}/status`,
        '--jq',
        '[.statuses[] | {context, state}]'
      )
    ),
    process.env.GITHUB_RUN_ID ?? '',
    process.env.LAND_CHECK_NAME ?? '',
    (process.env.LAND_REQUIRED_CHECKS ?? '')
      .split(',')
      .map((name) => name.trim())
      .filter((name) => name !== '')
  );

  if (checks !== '') return checks;

  const unread = aiReviewVerdict(runs, process.env.LAND_AI_REVIEWER ?? '');

  // A refusal that mentioned the exception would only confuse anybody it
  // is not open to.
  if (unread === '' || found.author !== process.env.LAND_GENERATED_BY) {
    return unread;
  }

  const notGenerated = generatedRefuses(pull, found);

  if (notGenerated !== '') return `${unread}, and ${notGenerated}`;

  console.log(
    `${unread}; landing it on its checks, as a generated release from ${found.author}`
  );

  return '';
};

/**
 * Whether someone's review counts, which is whether they could have landed
 * the change themselves. Asked once a person, however many reviews they left.
 */
const permissions = new Map<string, string>();
const canPush = (login: string) => {
  if (!permissions.has(login)) {
    permissions.set(
      login,
      gh(
        'api',
        `repos/${repository()}/collaborators/${login}/permission`,
        '--jq',
        '.permission'
      )
    );
  }

  return ['admin', 'maintain', 'write'].includes(permissions.get(login) ?? '');
};

/**
 * Reads every review on the pull request and works out where each person
 * entitled to review it finally stands.
 * @param {string} pull The pull request number.
 * @param {string} author Who opened it.
 * @returns {Reviewers} Who approved, and who still wants changes.
 */
const reviewersOfPull = (pull: string, author: string): Reviewers => {
  // One review a line, renamed on the way in to the camelCase the rest of
  // this file spells names in. `--slurp` cannot be combined with `--jq`, and
  // `--jq` over several pages prints each page's results in turn -- which,
  // one compact object a line, still reads back as one list.
  const reviews: Review[] = gh(
    'api',
    '--paginate',
    `repos/${repository()}/pulls/${pull}/reviews?per_page=100`,
    '--jq',
    '.[] | select(.user != null) | {login: .user.login, isBot: (.user.type == "Bot"), state, submittedAt: (.submitted_at // "")}'
  )
    .split('\n')
    .filter((line) => line.trim() !== '')
    .map((line) => JSON.parse(line));

  return reviewersOf(reviews, author, canPush);
};

/**
 * Counts the review threads nobody has resolved. Every finding, a person's or
 * a reviewer bot's, is either fixed and resolved or answered and resolved
 * before the change lands. Only GraphQL reports whether a thread is resolved.
 * @param {string} pull The pull request number.
 * @returns {number} How many are open.
 */
const unresolvedThreads = (pull: string) => {
  const [owner = '', name = ''] = repository().split('/');

  // `--paginate` follows `pageInfo` through `$endCursor` and runs `--jq` on
  // each page, so this prints one count a page, and they add up.
  return gh(
    'api',
    'graphql',
    '--paginate',
    '-F',
    `owner=${owner}`,
    '-F',
    `name=${name}`,
    '-F',
    `number=${pull}`,
    '-f',
    'query=query($owner: String!, $name: String!, $number: Int!, $endCursor: String) { repository(owner: $owner, name: $name) { pullRequest(number: $number) { reviewThreads(first: 100, after: $endCursor) { nodes { isResolved } pageInfo { hasNextPage endCursor } } } } }',
    '--jq',
    '[.data.repository.pullRequest.reviewThreads.nodes[] | select(.isResolved | not)] | length'
  )
    .split('\n')
    .filter((line) => line.trim() !== '')
    .reduce((sum, line) => sum + Number(line), 0);
};

/**
 * Writes a `Reviewed-by:` line for each person who approved.
 * @param {string[]} logins Who approved.
 * @returns {string[]} One trailer line each.
 */
const reviewedByLines = (logins: readonly string[]) =>
  logins.map((login) =>
    reviewedByLine(
      JSON.parse(
        gh('api', `users/${login}`, '--jq', '{login, id, name, email}')
      ) as Reviewer
    )
  );

/**
 * Says why the person asking is not entitled to land anything. Applying a
 * label needs only triage, which does not carry the right to push -- so
 * without this, the label would quietly hand out that right.
 * @returns {string} The reason, or an empty string if there is none.
 */
const actorRefuses = () => {
  const permission = gh(
    'api',
    `repos/${repository()}/collaborators/${actor()}/permission`,
    '--jq',
    '.permission'
  );

  return ['admin', 'maintain', 'write'].includes(permission)
    ? ''
    : `${actor()} has ${permission} access, which does not carry the right to push`;
};

/**
 * Says why a pull request cannot be landed as it stands.
 * @param {PullRequest} pull What GitHub reports about it.
 * @param {() => Reviewers} reviewers Where its reviewers stand, read when
 *   first needed.
 * @returns {string} The reason, or an empty string if there is none.
 */
const refuse = (pull: PullRequest, reviewers: () => Reviewers) => {
  if (pull.draft || pull.state !== 'open') {
    return `it is ${pull.draft ? 'a draft' : pull.state}`;
  }

  if (pull.mergeableState === 'dirty') {
    return `it conflicts with ${defaultBranch()}; rebase the branch onto it and push first`;
  }

  if (pull.base !== defaultBranch()) {
    return `it targets ${pull.base}; retarget it, or land its base first`;
  }

  if (pull.mergeableState === 'unknown') {
    return 'GitHub has not worked out whether it merges yet; try again shortly';
  }

  const unentitled = actorRefuses();

  if (unentitled !== '') return unentitled;

  const checks = checksRefuse(number ?? '', pull);

  if (checks !== '') return checks;

  const { requestedChanges } = reviewers();

  if (requestedChanges.length > 0) {
    return `changes are still requested by ${requestedChanges.join(', ')}`;
  }

  const open = unresolvedThreads(number ?? '');

  return open === 0
    ? ''
    : `${open} review thread${open === 1 ? ' is' : 's are'} unresolved`;
};

// Anything unexpected -- a network failure that outlived its retry, a
// command that is not installed -- should say so in a line rather than
// print a stack trace at whoever applied a label.
try {
  if (number === undefined || !/^\d+$/.test(number)) {
    console.error('Usage: nps "land <number> [--dry-run]"');
    process.exitCode = 1;
  } else {
    const pull = await readPull(number);
    const reviewers = once(() => reviewersOfPull(number, pull.author));
    const reason = refuse(pull, reviewers);

    if (reason !== '') {
      console.error(`#${number} cannot be landed: ${reason}.`);
      process.exitCode = 1;
    } else {
      // Asked of the API rather than of git, so that the branch under review
      // never has to be fetched. Running as `pull_request_target`, this holds
      // credentials that can write to the repository, and the safest thing to
      // do with a stranger's commits is to not have them on disk at all.
      // GitHub returns them oldest first, which is the order to read them in,
      // and merges are dropped since their messages say nothing.
      //
      // `--jq` beside `--paginate` filters each page and prints the results
      // one after another, so a branch past the first page of commits would
      // hand `JSON.parse` several arrays in a row and land nothing. `--slurp`
      // gathers the pages themselves into one array, and the filtering that
      // `--jq` was doing happens here instead.
      const pages: { parents: unknown[]; commit: { message: string } }[][] =
        JSON.parse(
          gh(
            'api',
            '--paginate',
            '--slurp',
            `repos/${repository()}/pulls/${number}/commits`
          )
        );
      const messages = pages
        .flat()
        .filter((commit) => commit.parents.length < 2)
        .map((commit) => commit.commit.message);
      const parts = messages.map((message) => partsOfMessage(message));
      const message = composeLandingMessage(
        parts,
        `https://github.com/${repository()}/pull/${number}`,
        reviewedByLines(reviewers().approved)
      );
      const problems = validateCommitMessage(`${pull.title}\n\n${message}`);
      const rule = '='.repeat(72);

      console.log(`${rule}\n${pull.title}\n\n${message}\n${rule}`);
      console.log(
        `#${number}: ${messages.length} commit${messages.length === 1 ? '' : 's'}, ${pull.mergeableState}`
      );

      if (messages.length === 0) {
        console.error(`\n#${number} has no commits over ${defaultBranch()}.`);
        process.exitCode = 1;
      } else if (problems.length > 0) {
        console.error(
          '\nThe message this would land does not pass its own rules:'
        );
        for (const problem of problems) console.error(`  ${problem}`);
        process.exitCode = 1;
      } else if (dryRun) {
        console.log('\nDry run; nothing landed.');
      } else {
        // The reviews were read before the message was built. Someone may have
        // asked for changes, withdrawn an approval, gained the right to review
        // or opened a thread since, and a squash merge cannot be taken back, so
        // all of it is read once more, permissions included, right before it.
        // Threads first, then reviews: the read nearest the merge is the
        // one that matters most, since a change request is the stronger no.
        const lateOpen = unresolvedThreads(number);
        permissions.clear();
        const late = reviewersOfPull(number, pull.author);
        const sameApprovals =
          [...late.approved].sort().join() ===
          [...reviewers().approved].sort().join();
        const lateReason =
          late.requestedChanges.length > 0
            ? `changes are now requested by ${late.requestedChanges.join(', ')}`
            : !sameApprovals
              ? 'its approvals changed while it was being landed; label it again'
              : lateOpen > 0
                ? `${lateOpen} review thread${lateOpen === 1 ? ' is' : 's are'} now unresolved`
                : '';

        if (lateReason !== '') {
          console.error(`\n#${number} cannot be landed: ${lateReason}.`);
          process.exitCode = 1;
        } else {
          const merged = JSON.parse(
            gh(
              'api',
              '-X',
              'PUT',
              `repos/${repository()}/pulls/${number}/merge`,
              '-f',
              'merge_method=squash',
              '-f',
              `commit_title=${pull.title}`,
              '-f',
              `commit_message=${message}`,
              '-f',
              `sha=${pull.head}`,
              '--jq',
              '{merged, sha}'
            )
          );

          if (merged.merged === true) console.log(`\nLanded as ${merged.sha}`);
          else {
            console.error(`\n#${number} did not merge.`);
            process.exitCode = 1;
          }
        }
      }
    }
  }
} catch (error) {
  console.error(
    `Could not land #${number}: ${error instanceof Error ? error.message.split(String.fromCharCode(10))[0] : String(error)}`
  );
  process.exitCode = 1;
}
