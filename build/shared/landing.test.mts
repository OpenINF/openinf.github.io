/**
 * @file Tests for building the message a pull request lands as.
 * @author The OpenINF Authors & Friends
 * @license MIT OR Apache-2.0 OR BlueOak-1.0.0
 * @module {type ES6Module} build/shared/landing.test
 */

import { deepStrictEqual, match, ok } from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { describe, test } from 'node:test';
import { validateCommitMessage } from '@openinf/portal/build/commit-message';
import {
  aiReviewVerdict,
  checksVerdict,
  composeLandingMessage,
  type GeneratedRelease,
  generatedReleaseVerdict,
  partsOfMessage,
  type Review,
  reviewedByLine,
  reviewersOf,
} from '@openinf/portal/build/landing';

const URL_ = 'https://github.com/OpenINF/openinf.github.io/pull/1234';

describe('partsOfMessage', () => {
  test('separates subject, body and trailers', () => {
    deepStrictEqual(
      partsOfMessage(
        '🏗️🔧：fix it\n\nWhy it needed fixing.\n\nSigned-off-by: A <a@e>\n'
      ),
      {
        subject: '🏗️🔧：fix it',
        body: ['Why it needed fixing.'],
        trailers: ['Signed-off-by: A <a@e>'],
      }
    );
  });

  test('lifts a trailer out of the middle of a body', () => {
    // A squashed message can only have one trailer block, at the end, so one
    // written half way up has to be found wherever it is.
    const { body, trailers } = partsOfMessage(
      '🏗️🔧：fix it\n\nRefs: https://x/1\n\nMore explanation.'
    );

    deepStrictEqual(trailers, ['Refs: https://x/1']);
    deepStrictEqual(body, ['More explanation.']);
  });

  test('reads a message written with carriage returns', () => {
    deepStrictEqual(
      partsOfMessage('🏗️🔧：fix it\r\n\r\nBody.\r\n\r\nFixes: https://x/1\r\n')
        .trailers,
      ['Fixes: https://x/1']
    );
  });
});

describe('composeLandingMessage', () => {
  test('a single commit lands as itself, plus where it came from', () => {
    const parts = [partsOfMessage('🏗️🔧：fix it\n\nWhy.\n\nRefs: https://x/1')];

    // `PR-URL` comes before `Refs` in the documented order, so the trailer
    // the commit carried moves below the one the landing adds.
    deepStrictEqual(
      composeLandingMessage(parts, URL_),
      `Why.\n\nPR-URL: ${URL_}\nRefs: https://x/1`
    );
  });

  test('several commits keep every word, subjects as headings', () => {
    const parts = [
      partsOfMessage('🏗️✨：the first thing\n\nWhy the first.'),
      partsOfMessage('🏗️🔧：the second thing\n\nWhy the second.'),
    ];

    deepStrictEqual(
      composeLandingMessage(parts, URL_),
      [
        '🏗️✨：the first thing',
        '',
        'Why the first.',
        '',
        '🏗️🔧：the second thing',
        '',
        'Why the second.',
        '',
        `PR-URL: ${URL_}`,
      ].join('\n')
    );
  });

  test('gathers scattered trailers into one block, in order', () => {
    const parts = [
      partsOfMessage('🏗️✨：one\n\nA.\n\nFixes: https://x/9'),
      partsOfMessage(
        '🏗️🔧：two\n\nB.\n\nAssisted-by: Claude-Code:claude-opus-5\nSigned-off-by: D <d@e>'
      ),
    ];
    const message = composeLandingMessage(parts, URL_);
    const block = message.slice(message.lastIndexOf('\n\n') + 2).split('\n');

    deepStrictEqual(block, [
      'Signed-off-by: D <d@e>',
      'Assisted-by: Claude-Code:claude-opus-5',
      `PR-URL: ${URL_}`,
      'Fixes: https://x/9',
    ]);
  });

  test('keeps one copy of a trailer both commits carried', () => {
    const signed = 'Signed-off-by: D <d@e>';
    const parts = [
      partsOfMessage(`🏗️✨：one\n\nA.\n\n${signed}`),
      partsOfMessage(`🏗️🔧：two\n\nB.\n\n${signed}`),
    ];

    deepStrictEqual(
      composeLandingMessage(parts, URL_)
        .split('\n')
        .filter((l) => l === signed).length,
      1
    );
  });

  test('drops a Refs that duplicates a Fixes', () => {
    const parts = [
      partsOfMessage('🏗️✨：one\n\nA.\n\nRefs: https://x/9'),
      partsOfMessage('🏗️🔧：two\n\nB.\n\nFixes: https://x/9'),
    ];
    const message = composeLandingMessage(parts, URL_);

    ok(message.includes('Fixes: https://x/9'));
    ok(!message.includes('Refs: https://x/9'));
  });
});

describe('composeLandingMessage with approvals', () => {
  test('adds a Reviewed-by line after PR-URL, as the order requires', () => {
    const message = composeLandingMessage(
      [
        partsOfMessage(
          '🏗️🔧：fix it\n\nSigned-off-by: Ada Lovelace <ada@example.com>'
        ),
      ],
      URL_,
      ['Reviewed-by: Grace Hopper <1234+grace@users.noreply.github.com>']
    );

    deepStrictEqual(message.split('\n').slice(-3), [
      'Signed-off-by: Ada Lovelace <ada@example.com>',
      `PR-URL: ${URL_}`,
      'Reviewed-by: Grace Hopper <1234+grace@users.noreply.github.com>',
    ]);
    deepStrictEqual(validateCommitMessage(`🏗️🔧：fix it\n\n${message}`), []);
  });
});

describe('reviewersOf', () => {
  const review = (
    login: string,
    state: string,
    submittedAt: string,
    isBot = false
  ): Review => ({ login, state, submittedAt, isBot });
  const everyone = () => true;

  test('counts an approval', () => {
    deepStrictEqual(
      reviewersOf([review('grace', 'APPROVED', '2026-01-01')], 'ada', everyone),
      { approved: ['grace'], requestedChanges: [] }
    );
  });

  test('reads only the last review that took a side', () => {
    const reviews = [
      review('grace', 'APPROVED', '2026-01-02'),
      review('grace', 'CHANGES_REQUESTED', '2026-01-01'),
      review('alan', 'APPROVED', '2026-01-01'),
      review('alan', 'CHANGES_REQUESTED', '2026-01-03'),
      review('alan', 'COMMENTED', '2026-01-04'),
    ];

    deepStrictEqual(reviewersOf(reviews, 'ada', everyone), {
      approved: ['grace'],
      requestedChanges: ['alan'],
    });
  });

  test('skips a dismissed review, leaving the stance before it', () => {
    deepStrictEqual(
      reviewersOf(
        [
          review('alan', 'CHANGES_REQUESTED', '2026-01-01'),
          review('alan', 'DISMISSED', '2026-01-02'),
          review('grace', 'DISMISSED', '2026-01-01'),
        ],
        'ada',
        everyone
      ),
      { approved: [], requestedChanges: ['alan'] }
    );
  });

  test('never counts the author or a bot', () => {
    deepStrictEqual(
      reviewersOf(
        [
          review('Ada', 'APPROVED', '2026-01-01'),
          review('coderabbitai[bot]', 'APPROVED', '2026-01-01', true),
          review('helper', 'APPROVED', '2026-01-01', true),
        ],
        'ada',
        everyone
      ),
      { approved: [], requestedChanges: [] }
    );
  });

  test('counts only someone entitled to land the change', () => {
    deepStrictEqual(
      reviewersOf(
        [
          review('grace', 'APPROVED', '2026-01-01'),
          review('passerby', 'APPROVED', '2026-01-01'),
          review('troll', 'CHANGES_REQUESTED', '2026-01-01'),
        ],
        'ada',
        (login) => login === 'grace'
      ),
      { approved: ['grace'], requestedChanges: [] }
    );
  });
});

describe('reviewedByLine', () => {
  test('uses the name and public address when there are both', () => {
    deepStrictEqual(
      reviewedByLine({
        login: 'grace',
        id: 1234,
        name: 'Grace Hopper',
        email: 'grace@example.com',
      }),
      'Reviewed-by: Grace Hopper <grace@example.com>'
    );
  });

  test('falls back to the login and the no-reply address', () => {
    deepStrictEqual(
      reviewedByLine({ login: 'grace', id: 1234, name: null, email: null }),
      'Reviewed-by: grace <1234+grace@users.noreply.github.com>'
    );
  });
});

describe('aiReviewVerdict', () => {
  const run = (conclusion: string | null, title: string, startedAt = '1') => ({
    name: 'CodeRabbit',
    status: conclusion === null ? 'in_progress' : 'completed',
    conclusion,
    app: 'coderabbitai',
    title,
    startedAt,
  });

  test('asks nothing when no reviewer is configured', () => {
    deepStrictEqual(aiReviewVerdict([], ''), '');
  });

  test('accepts a review of this commit', () => {
    deepStrictEqual(
      aiReviewVerdict([run('success', 'Finished')], 'coderabbitai'),
      ''
    );
  });

  test('refuses when the reviewer never reported on this commit', () => {
    match(aiReviewVerdict([], 'coderabbitai'), /has not reviewed this commit/);
  });

  test('refuses a paused or rate-limited review, which GitHub calls skipped', () => {
    match(
      aiReviewVerdict([run('skipped', 'Review paused')], 'coderabbitai'),
      /did not review this commit \(Review paused\)/
    );
  });

  test('refuses while the review is still running', () => {
    match(
      aiReviewVerdict([run(null, 'Reviewing')], 'coderabbitai'),
      /still reviewing/
    );
  });

  test('reads only the newest run', () => {
    deepStrictEqual(
      aiReviewVerdict(
        [run('skipped', 'Review paused', '1'), run('success', 'Finished', '2')],
        'coderabbitai'
      ),
      ''
    );
  });
});

describe('the message that comes out', () => {
  test('passes the rules a commit answers to', () => {
    const parts = [
      partsOfMessage(
        '🏗️✨：one\n\nA reason.\n\nSigned-off-by: D <d@e>\nAssisted-by: Claude-Code:claude-opus-5'
      ),
      partsOfMessage('🏗️🔧：two\n\nAnother reason.'),
    ];
    const subject = '🏗️✨：land two things at once';

    deepStrictEqual(
      validateCommitMessage(
        `${subject}\n\n${composeLandingMessage(parts, URL_)}`
      ),
      []
    );
  });

  test('ends in a block git reads as trailers', () => {
    const parts = [
      partsOfMessage('🏗️✨：one\n\nA reason.\n\nSigned-off-by: D <d@e>'),
    ];
    const message = `🏗️✨：one\n\n${composeLandingMessage(parts, URL_)}`;
    const parsed = execFileSync('git', ['interpret-trailers', '--parse'], {
      encoding: 'utf8',
      input: message,
    })
      .split('\n')
      .filter(Boolean);

    deepStrictEqual(parsed, ['Signed-off-by: D <d@e>', `PR-URL: ${URL_}`]);
  });

  test('a body that would be too wide is still reported', () => {
    // The rules are applied to the composed message, not to the commits it
    // came from, so an over-wide line cannot slip through the join.
    const parts = [partsOfMessage(`🏗️✨：one\n\n${'word '.repeat(20)}`)];

    match(
      validateCommitMessage(
        `🏗️✨：one\n\n${composeLandingMessage(parts, URL_)}`
      ).join(),
      /the limit is 72/
    );
  });
});

describe('checksVerdict', () => {
  const run = (
    name: string,
    conclusion: string | null,
    status = 'completed'
  ) => ({
    name,
    status,
    conclusion,
  });

  const at = (
    name: string,
    conclusion: string | null,
    startedAt: string,
    status = 'completed'
  ) => ({ name, conclusion, startedAt, status });

  test('says nothing when everything passed', () => {
    deepStrictEqual(checksVerdict([run('Lint and test', 'success')], []), '');
  });

  test('refuses to land when GitHub reports no checks', () => {
    // An empty answer read as a passing one. `main` carries no branch
    // protection, so nothing else stood between the label and the merge.
    match(checksVerdict([], []), /reported no checks/);
  });

  test('requires the configured checks to have reported', () => {
    // A third-party status answers in seconds; this repository's workflows
    // take longer to create their check runs. In between, the pull request
    // looks green and has been built by nobody.
    match(
      checksVerdict(
        [run('Lint and test', 'success')],
        [{ context: 'Socket Security', state: 'success' }],
        '',
        '',
        ['Lint and test', 'CodeQL']
      ),
      /have not reported: CodeQL/
    );
  });

  test('accepts the configured checks once they pass', () => {
    deepStrictEqual(
      checksVerdict(
        [run('Lint and test', 'success'), run('CodeQL', 'success')],
        [],
        '',
        '',
        ['Lint and test', 'CodeQL']
      ),
      ''
    );
  });

  test('reads only the newest run of a check', () => {
    // A workflow that cancels superseded runs leaves the cancelled one on the
    // commit beside the run that replaced it.
    deepStrictEqual(
      checksVerdict(
        [
          at('Title and description', 'cancelled', '2026-08-24T02:03:54Z'),
          at('Title and description', 'success', '2026-08-24T02:03:58Z'),
        ],
        []
      ),
      ''
    );
  });

  test('still reports a check whose newest run failed', () => {
    match(
      checksVerdict(
        [
          at('Lint and test', 'success', '2026-08-24T02:00:00Z'),
          at('Lint and test', 'failure', '2026-08-24T02:10:00Z'),
        ],
        []
      ),
      /did not pass: Lint and test/
    );
  });

  test('counts anything still running against it', () => {
    // A label applied while a check was in flight says nothing about how that
    // check turned out.
    match(
      checksVerdict([run('Lint and test', null, 'in_progress')], []),
      /have not finished: Lint and test/
    );
  });

  test('reports a failure by name', () => {
    match(
      checksVerdict([run('CodeQL', 'failure')], []),
      /did not pass: CodeQL/
    );
  });

  test('treats neutral and skipped as no complaint', () => {
    deepStrictEqual(
      checksVerdict(
        [run('Pages changed', 'neutral'), run('Deploy', 'skipped')],
        []
      ),
      ''
    );
  });

  test('reads the older commit statuses too', () => {
    // Some services on this repository report these rather than check runs,
    // so looking only at check runs would call a red commit green.
    match(
      checksVerdict([], [{ context: 'ci/legacy', state: 'failure' }]),
      /did not pass: ci\/legacy/
    );
  });

  test('holds a pending status back as well', () => {
    match(
      checksVerdict([], [{ context: 'ci/legacy', state: 'pending' }]),
      /have not finished: ci\/legacy/
    );
  });

  test('reports everything wrong, not just the first', () => {
    match(
      checksVerdict([run('A', 'failure'), run('B', 'timed_out')], []),
      /did not pass: A, B/
    );
  });
});

describe('checksVerdict and its own run', () => {
  test('does not wait for the queue that is doing the asking', () => {
    // The queue reports as a check itself, so counting it would mean waiting
    // for a job that cannot finish until it stops waiting.
    const own = {
      name: 'Land',
      status: 'in_progress',
      conclusion: null,
      detailsUrl: 'https://github.com/o/r/actions/runs/999/job/1',
    };

    deepStrictEqual(
      checksVerdict(
        [own, { name: 'Lint', status: 'completed', conclusion: 'success' }],
        [],
        '999'
      ),
      ''
    );
  });

  test('still waits for a different run', () => {
    const other = {
      name: 'Lint',
      status: 'in_progress',
      conclusion: null,
      detailsUrl: 'https://github.com/o/r/actions/runs/1000/job/1',
    };

    match(checksVerdict([other], [], '999'), /have not finished: Lint/);
  });

  test('does not cite the refusal it left behind last time', () => {
    // A refusal exits non-zero, so an attempt made while a check was still
    // running leaves a failed check of its own on the commit. Counting it
    // would mean the first refusal decided every later one, and the pull
    // request could never be landed from that commit again.
    const earlier = {
      name: 'Land',
      status: 'completed',
      conclusion: 'failure',
      detailsUrl: 'https://github.com/o/r/actions/runs/998/job/1',
    };

    deepStrictEqual(
      checksVerdict(
        [earlier, { name: 'Lint', status: 'completed', conclusion: 'success' }],
        [],
        '999',
        'Land'
      ),
      ''
    );
  });

  test('still reports a failure that is not the queue', () => {
    match(
      checksVerdict(
        [{ name: 'Lint', status: 'completed', conclusion: 'failure' }],
        [],
        '999',
        'Land'
      ),
      /did not pass: Lint/
    );
  });
});

describe('a folded trailer', () => {
  const folded = [
    '🏗️🔧：fix it',
    '',
    'A body line.',
    '',
    'Co-authored-by: Jane Doe',
    '    <jane@example.com>',
    'Signed-off-by: Derek Lewis <derek@example.com>',
  ].join('\n');

  test('is one trailer, not a trailer and a stranded line', () => {
    const parts = partsOfMessage(folded);
    deepStrictEqual(parts.body, ['A body line.']);
    deepStrictEqual(parts.trailers, [
      'Co-authored-by: Jane Doe\n    <jane@example.com>',
      'Signed-off-by: Derek Lewis <derek@example.com>',
    ]);
  });

  test('lands with its value still attached to it', () => {
    const message = composeLandingMessage(
      [partsOfMessage(folded)],
      'https://example.com/pull/1'
    );
    deepStrictEqual(message.split('\n'), [
      'A body line.',
      '',
      'Co-authored-by: Jane Doe',
      '    <jane@example.com>',
      'Signed-off-by: Derek Lewis <derek@example.com>',
      'PR-URL: https://example.com/pull/1',
    ]);
    deepStrictEqual(validateCommitMessage(`🏗️🔧：fix it\n\n${message}`), []);
  });

  test('does not swallow an indented body line after prose', () => {
    const parts = partsOfMessage(
      '🏗️🔧：fix it\n\nA body line.\n    an indented one\n\nPR-URL: x'
    );
    deepStrictEqual(parts.body, ['A body line.', '    an indented one']);
    deepStrictEqual(parts.trailers, ['PR-URL: x']);
  });
});

describe('generatedReleaseVerdict', () => {
  const app = 'docs-sync[bot]';
  const directory = 'vendor/sdk-api';
  const added = (path: string) => ({ path, status: 'added' });
  const release: GeneratedRelease = {
    author: app,
    head: 'abc',
    ownBranch: true,
    changedFiles: 3,
    files: [
      added('vendor/sdk-api/3.0.0/manifest.json'),
      added('vendor/sdk-api/3.0.0/docs/navigation.json'),
      added('vendor/sdk-api/3.0.0/docs/util/README.md'),
    ],
    pushes: [{ login: app, after: 'abc' }],
    existing: ['2.0.0', 'README.md'],
  };
  const verdict = (change: Partial<GeneratedRelease> = {}) =>
    generatedReleaseVerdict({ ...release, ...change }, app, directory);
  const withFile = (file: { path: string; status: string }) =>
    verdict({ changedFiles: 4, files: [...release.files, file] });

  test('accepts one new release the app brought', () => {
    deepStrictEqual(verdict(), '');
  });

  test('is closed to everybody unless a repository opens it', () => {
    ok(generatedReleaseVerdict(release, '', directory));
    ok(generatedReleaseVerdict(release, app, ''));
    // Anybody can register a login without `[bot]`.
    ok(
      generatedReleaseVerdict(
        {
          ...release,
          author: 'ada',
          pushes: [{ login: 'ada', after: 'abc' }],
        },
        'ada',
        directory
      )
    );
  });

  test('refuses a pull request anybody else opened', () => {
    ok(verdict({ author: 'ada' }).includes('did not open it'));
    ok(verdict({ author: 'renovate[bot]' }).includes('did not open it'));
  });

  test('refuses a branch anybody else pushed to, before or after', () => {
    const pushes = [
      { login: app, after: 'abc' },
      { login: 'ada', after: 'def' },
    ];

    ok(verdict({ pushes, head: 'def' }).startsWith('ada pushed'));
    ok(verdict({ pushes, head: 'abc' }).startsWith('ada pushed'));
  });

  test('refuses a commit GitHub has no push for', () => {
    ok(verdict({ head: 'def' }).includes('no record'));
    ok(verdict({ pushes: [] }).includes('no record'));
    ok(verdict({ ownBranch: false }).includes('another repository'));
  });

  test('refuses a list of files that is not all of them', () => {
    ok(verdict({ changedFiles: 3001 }).includes('3001'));
    ok(verdict({ changedFiles: 0, files: [] }));
  });

  test('refuses a change to a file that already exists', () => {
    for (const status of ['modified', 'removed', 'renamed', 'copied']) {
      ok(
        withFile({
          path: 'vendor/sdk-api/3.0.0/docs/a.md',
          status,
        }).includes(status)
      );
    }
  });

  test('refuses a file anywhere else, or of any other kind', () => {
    for (const path of [
      '.github/workflows/deploy.yml',
      'package.json',
      'vendor/sdk-api/README.md',
      'vendor/sdk-api/3.0.0.md',
      'vendor/sdk-api/latest/docs/a.md',
      'vendor/sdk-api-other/3.0.0/docs/a.md',
      'x/vendor/sdk-api/3.0.0/docs/a.md',
      'vendor/sdk-api/3.0.0/docs/a.mjs',
      'vendor/sdk-api/3.0.0/docs/a.html',
      'vendor/sdk-api/3.0.0/.gitattributes',
    ]) {
      ok(withFile(added(path)).startsWith(path), path);
    }
  });

  test('refuses two releases, or one that is already there', () => {
    ok(
      withFile(added('vendor/sdk-api/3.0.1/docs/a.md')).includes(
        'more than one'
      )
    );
    ok(verdict({ existing: ['3.0.0'] }).includes('already exists'));
  });
});
