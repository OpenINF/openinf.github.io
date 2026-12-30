/**
 * @file Tests for building a change receipt.
 * @author The OpenINF Authors & Friends
 * @license MIT OR Apache-2.0 OR BlueOak-1.0.0
 * @module {type ES6Module} build/shared/receipt.test
 */

import { deepStrictEqual, ok, strictEqual } from 'node:assert/strict';
import { describe, test } from 'node:test';
import {
  type CheckFact,
  changeReceipt,
  commitObjectDigest,
  gitTrailers,
  type PullRequestFact,
  parseCommitObject,
  type ReceiptInputs,
  type ReviewFact,
} from '@openinf/portal/build/receipt';

const HEAD = 'b'.repeat(40);

const RAW = [
  `tree ${'1'.repeat(40)}`,
  `parent ${'2'.repeat(40)}`,
  'author Ada Lovelace <ada@example.org> 1700000000 +0000',
  'committer GitHub <noreply@github.com> 1700000100 -0500',
  'gpgsig -----BEGIN PGP SIGNATURE-----',
  ' ',
  ' abc',
  ' -----END PGP SIGNATURE-----',
  '',
  '📖✨：say something',
  '',
  'Why it was said.',
  '',
  'Signed-off-by: Ada Lovelace <ada@example.org>',
  'Assisted-by: Some-Agent:some-model',
  'PR-URL: https://github.com/o/r/pull/7',
  '',
].join('\n');

const PULL: PullRequestFact = {
  number: 7,
  url: 'https://github.com/o/r/pull/7',
  title: '📖✨：say something',
  author: 'ada',
  baseRef: 'live',
  headSha: HEAD,
  mergedAt: '2026-01-01T00:10:00Z',
  mergedBy: 'queue[bot]',
  landingRequestedBy: 'ada',
};

const check = (overrides: Partial<CheckFact>): CheckFact => ({
  id: 1,
  name: 'Lint and test',
  app: 'github-actions',
  status: 'completed',
  conclusion: 'success',
  url: 'https://github.com/o/r/runs/1',
  startedAt: '2026-01-01T00:00:30Z',
  completedAt: '2026-01-01T00:01:00Z',
  ...overrides,
});

const review = (overrides: Partial<ReviewFact>): ReviewFact => ({
  id: 1,
  login: 'bea',
  state: 'COMMENTED',
  commitId: 'c'.repeat(40),
  submittedAt: '2026-01-01T00:02:00Z',
  hasBody: false,
  ...overrides,
});

const inputs = (overrides: Partial<ReceiptInputs> = {}): ReceiptInputs => ({
  repository: 'o/r',
  sha: 'a'.repeat(40),
  commit: parseCommitObject(RAW),
  pullRequest: PULL,
  checks: [
    check({}),
    check({ name: 'CodeRabbit', app: 'coderabbitai', url: 'cr' }),
  ],
  statuses: [{ context: 'DeepSource: Shell', state: 'success' }],
  reviews: [],
  reviewComments: [],
  trailers: [
    'Signed-off-by: Ada Lovelace <ada@example.org>',
    'Assisted-by: Some-Agent:some-model',
    'PR-URL: https://github.com/o/r/pull/7',
  ],
  aiReviewCheck: { app: 'coderabbitai', name: 'CodeRabbit' },
  queueCheck: { app: 'github-actions', name: 'Land' },
  observedAt: '2026-01-01T00:11:00Z',
  ...overrides,
});

describe('parseCommitObject', () => {
  test('reads the headers and skips a folded signature', () => {
    const commit = parseCommitObject(RAW);

    strictEqual(commit.tree, '1'.repeat(40));
    deepStrictEqual(commit.parents, ['2'.repeat(40)]);
    strictEqual(commit.author, 'Ada Lovelace <ada@example.org>');
    strictEqual(commit.committer, 'GitHub <noreply@github.com>');
    strictEqual(commit.message.split('\n')[0], '📖✨：say something');
  });

  test('keeps every parent of a merge', () => {
    const commit = parseCommitObject(
      `tree t\nparent p1\nparent p2\nauthor A <a> 1 +0000\n\nmerge\n`
    );

    deepStrictEqual(commit.parents, ['p1', 'p2']);
  });
});

describe('commitObjectDigest', () => {
  test('is the SHA-256 of what `git cat-file commit` prints', () => {
    // Worked out once with `sha256sum` over the same bytes, and written
    // down rather than recomputed, so the test needs no tool beyond Node.
    strictEqual(
      commitObjectDigest(Buffer.from(RAW)),
      '70dcdfcfeb253de2bbb250aa57d80a98bef6edf8610f3cfd11f04efc7d35a5c9'
    );
  });
});

describe('gitTrailers', () => {
  test('reads a trailer that follows prose in the last paragraph', () => {
    // git takes this block as trailers; a reader that wants the paragraph to
    // open with one would find none.
    deepStrictEqual(
      gitTrailers(
        'Subject line\n\nNote without colon\nSigned-off-by: Ada <ada@example.org>\n'
      ),
      ['Signed-off-by: Ada <ada@example.org>']
    );
  });

  test('joins a folded trailer into one line', () => {
    deepStrictEqual(
      gitTrailers(
        'Subject\n\nSigned-off-by: Ada\n <ada@example.org>\nAssisted-by: Agent:model\n'
      ),
      ['Signed-off-by: Ada <ada@example.org>', 'Assisted-by: Agent:model']
    );
  });
});

describe('changeReceipt', () => {
  test('records the pull request, its checks and the declared trailers', () => {
    const receipt = changeReceipt(inputs());

    strictEqual(receipt.commit.subject, '📖✨：say something');
    strictEqual(receipt.pullRequest?.landingRequestedBy, 'ada');
    strictEqual(receipt.checks.sha, HEAD);
    strictEqual(receipt.checks.passed, true);
    deepStrictEqual(
      receipt.checks.runs.map((run) => run.name),
      ['CodeRabbit', 'Lint and test']
    );
    deepStrictEqual(receipt.declared.trailers, [
      { token: 'Signed-off-by', value: 'Ada Lovelace <ada@example.org>' },
      { token: 'Assisted-by', value: 'Some-Agent:some-model' },
      { token: 'PR-URL', value: 'https://github.com/o/r/pull/7' },
    ]);
  });

  test('keeps the run that started last, whenever it finished', () => {
    const older = check({
      conclusion: 'failure',
      startedAt: '2026-01-01T00:01:00Z',
    });
    const newer = (completedAt: string) =>
      check({ id: 2, startedAt: '2026-01-01T00:02:00Z', completedAt });
    const conclusions = (checks: CheckFact[]) =>
      changeReceipt(inputs({ checks })).checks.runs.map(
        (run) => run.conclusion
      );

    // The replacement finishing first, last, and at the same moment.
    for (const finished of ['2026-01-01T00:03:00Z', '2026-01-01T00:09:00Z']) {
      const replacement = newer(finished);

      deepStrictEqual(
        conclusions([
          { ...older, completedAt: '2026-01-01T00:05:00Z' },
          replacement,
        ]),
        ['success']
      );
      deepStrictEqual(
        conclusions([
          replacement,
          { ...older, completedAt: '2026-01-01T00:05:00Z' },
        ]),
        ['success']
      );
    }

    deepStrictEqual(
      conclusions([
        { ...older, completedAt: '2026-01-01T00:05:00Z' },
        newer('2026-01-01T00:05:00Z'),
      ]),
      ['success']
    );
  });

  test('tells runs started together apart by id, in either order', () => {
    const first = check({ id: 7, conclusion: 'failure' });
    const second = check({
      id: 8,
      completedAt: '2026-01-01T00:00:45Z',
    });

    for (const checks of [
      [first, second],
      [second, first],
    ]) {
      deepStrictEqual(
        changeReceipt(inputs({ checks })).checks.runs.map((run) => run.id),
        [8]
      );
    }
  });

  test('places a run with no start time by id alone', () => {
    const started = check({ id: 8 });
    const ids = (checks: CheckFact[]) =>
      changeReceipt(inputs({ checks })).checks.runs.map((run) => run.id);

    // Cancelled before it started, and older than the run that did start.
    const cancelled = check({
      id: 7,
      conclusion: 'cancelled',
      startedAt: null,
    });
    // Queued after the run it is to replace.
    const queued = check({
      id: 9,
      status: 'queued',
      conclusion: null,
      startedAt: null,
      completedAt: null,
    });

    deepStrictEqual(ids([cancelled, started]), [8]);
    deepStrictEqual(ids([started, cancelled]), [8]);
    deepStrictEqual(ids([started, queued]), [9]);
    deepStrictEqual(ids([queued, started]), [9]);
  });

  test('picks the same run whatever order three were listed in', () => {
    const runs = [
      check({ id: 1, startedAt: '2026-01-01T00:02:00Z' }),
      check({ id: 2, conclusion: 'cancelled', startedAt: null }),
      check({ id: 3, startedAt: '2026-01-01T00:01:00Z' }),
    ];
    const orders = [
      [0, 1, 2],
      [0, 2, 1],
      [1, 0, 2],
      [1, 2, 0],
      [2, 0, 1],
      [2, 1, 0],
    ];
    const picked = orders.map(
      (order) =>
        changeReceipt(
          inputs({ checks: order.map((index) => runs[index] as CheckFact) })
        ).checks.runs[0]?.id
    );

    // Run 2 was cancelled before it started, and run 3 was created after it
    // and did start, so run 2 cannot win; run 1 started last.
    deepStrictEqual(new Set(picked), new Set([1]));
  });

  test('leaves the commit queue’s own run out of the verdict', () => {
    const landing = check({
      id: 5,
      name: 'Land',
      status: 'in_progress',
      conclusion: null,
      completedAt: null,
    });
    const receipt = changeReceipt(
      inputs({ checks: [...inputs().checks, landing] })
    );

    strictEqual(receipt.checks.passed, true);
    ok(receipt.checks.runs.some((run) => run.name === 'Land'));
    strictEqual(
      changeReceipt(inputs({ checks: [landing], queueCheck: null })).checks
        .passed,
      false
    );
  });

  test('says so when a check did not pass', () => {
    const receipt = changeReceipt(
      inputs({ checks: [check({ conclusion: 'failure' })] })
    );

    strictEqual(receipt.checks.passed, false);
    strictEqual(
      receipt.checks.reason,
      'these did not pass: github-actions/Lint and test'
    );
  });

  test('keeps apart checks of the same name from different apps', () => {
    const receipt = changeReceipt(
      inputs({
        checks: [
          check({ name: 'Scan', app: 'alpha-ci', conclusion: 'failure' }),
          check({
            name: 'Scan',
            app: 'zeta-ci',
            completedAt: '2026-01-01T00:02:00Z',
          }),
        ],
      })
    );

    strictEqual(receipt.checks.passed, false);
    strictEqual(receipt.checks.reason, 'these did not pass: alpha-ci/Scan');
  });

  test('takes the review’s own check, never another from the same app', () => {
    const receipt = changeReceipt(
      inputs({
        checks: [
          check({
            name: 'CodeRabbit Security',
            app: 'coderabbitai',
            conclusion: 'failure',
          }),
        ],
      })
    );

    strictEqual(receipt.aiReview, null);
  });

  test('records the automated reviewer’s check, or its absence', () => {
    strictEqual(changeReceipt(inputs()).aiReview?.conclusion, 'success');
    strictEqual(changeReceipt(inputs({ checks: [check({})] })).aiReview, null);
  });

  test('marks which reviews were left on the pull request’s last head', () => {
    const receipt = changeReceipt(
      inputs({
        reviews: [
          review({
            id: 1,
            state: 'APPROVED',
            commitId: HEAD,
            submittedAt: '2026-01-01T00:05:00Z',
          }),
          review({ id: 2, submittedAt: '2026-01-01T00:02:00Z' }),
        ],
      })
    );

    deepStrictEqual(
      receipt.reviews.map((review) => [review.state, review.onPullRequestHead]),
      [
        ['COMMENTED', false],
        ['APPROVED', true],
      ]
    );
  });

  test('leaves out reviews that are only replies', () => {
    const receipt = changeReceipt(
      inputs({
        reviews: [
          review({ id: 1, submittedAt: '2026-01-01T00:01:00Z' }),
          review({ id: 2, submittedAt: '2026-01-01T00:02:00Z' }),
          review({ id: 3, submittedAt: '2026-01-01T00:03:00Z', hasBody: true }),
          review({ id: 4, submittedAt: '2026-01-01T00:04:00Z' }),
          review({ id: 5, submittedAt: '2026-01-01T00:05:00Z' }),
          review({
            id: 6,
            state: 'APPROVED',
            submittedAt: '2026-01-01T00:06:00Z',
          }),
        ],
        reviewComments: [
          // 1 starts a thread; 2 only answers it.
          { review: 1, reply: false },
          { review: 2, reply: true },
          // 3 answers, but says something of its own.
          { review: 3, reply: true },
          // 4 answers one thread and starts another.
          { review: 4, reply: true },
          { review: 4, reply: false },
          // 5 has no inline comments at all; 6 approves with a reply.
          { review: 6, reply: true },
        ],
      })
    );

    deepStrictEqual(
      receipt.reviews.map((kept) => kept.submittedAt.slice(15, 16)),
      ['1', '3', '4', '5', '6']
    );
  });

  test('passes nothing when the commit came without a pull request', () => {
    const receipt = changeReceipt(
      inputs({ pullRequest: null, checks: [], statuses: [] })
    );

    strictEqual(receipt.checks.sha, null);
    strictEqual(receipt.checks.treeMatched, null);
    strictEqual(receipt.checks.passed, false);
    strictEqual(receipt.checks.reason, 'no pull request');
  });

  test('reports whether the landed commit tree matches the PR head tree', () => {
    const matching = changeReceipt(
      inputs({ pullRequest: { ...PULL, headTree: '1'.repeat(40) } })
    );
    const differing = changeReceipt(
      inputs({ pullRequest: { ...PULL, headTree: '9'.repeat(40) } })
    );

    strictEqual(matching.pullRequest?.headTree, '1'.repeat(40));
    strictEqual(matching.checks.treeMatched, true);
    strictEqual(differing.pullRequest?.headTree, '9'.repeat(40));
    strictEqual(differing.checks.treeMatched, false);
  });

  test('leaves treeMatched null when either tree SHA is missing', () => {
    const omitted = changeReceipt(inputs());
    const explicitNull = changeReceipt(
      inputs({ pullRequest: { ...PULL, headTree: null } })
    );
    const emptyHeadTree = changeReceipt(
      inputs({ pullRequest: { ...PULL, headTree: '' } })
    );
    const emptyCommitTree = changeReceipt(
      inputs({
        commit: { ...parseCommitObject(RAW), tree: '' },
        pullRequest: { ...PULL, headTree: '1'.repeat(40) },
      })
    );

    strictEqual(omitted.pullRequest?.headTree, null);
    strictEqual(omitted.checks.treeMatched, null);
    strictEqual(explicitNull.pullRequest?.headTree, null);
    strictEqual(explicitNull.checks.treeMatched, null);
    strictEqual(emptyHeadTree.pullRequest?.headTree, null);
    strictEqual(emptyHeadTree.checks.treeMatched, null);
    strictEqual(emptyCommitTree.checks.treeMatched, null);
  });
});
