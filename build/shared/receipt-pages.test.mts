/**
 * @file Tests for checking change receipts and laying them out as pages.
 * @author The OpenINF Authors & Friends
 * @license MIT OR Apache-2.0 OR BlueOak-1.0.0
 * @module {type ES6Module} build/shared/receipt-pages.test
 *
 * The fixture is a real receipt, for a commit on the portal's `live`, as
 * GitHub's API returned it, with the commit object it was signed over. The
 * trust root is the one the TUF client ships with, so the checks run with
 * no network, exactly as they do against a fresh root.
 */

import {
  deepStrictEqual,
  match,
  ok,
  strictEqual,
  throws,
} from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { describe, test } from 'node:test';
import { commitObjectDigest } from '@openinf/portal/build/receipt';
import {
  attestationIdFrom,
  type CheckedReceipt,
  checkReceipt,
  derUtf8String,
  ForeignSignerError,
  isSafeHref,
  link,
  losslessJson,
  RECEIPT_SOURCES,
  type ReceiptRepository,
  type ReceiptSource,
  receiptPages,
  receiptPolicy,
  renderCommitPage,
  renderRepositoryPage,
  shellQuote,
  time,
  trustMaterialFrom,
} from '@openinf/portal/build/receipt-pages';
import { TrustedRoot } from '@sigstore/protobuf-specs';

const fixture = JSON.parse(
  readFileSync(new URL('change-receipt-fixture.json', import.meta.url), 'utf8')
) as {
  sha: string;
  digest: string;
  commitObject: string;
  bundleUrl: string;
  bundle: {
    dsseEnvelope: { payload: string };
    verificationMaterial: {
      timestampVerificationData?: {
        rfc3161Timestamps: { signedTimestamp: string }[];
      };
      tlogEntries: { inclusionProof?: unknown }[];
    };
  };
};

const seeds = createRequire(import.meta.url)('@sigstore/tuf/seeds.json');
const trust = trustMaterialFrom(
  TrustedRoot.fromJSON(
    JSON.parse(
      Buffer.from(
        seeds['https://tuf-repo-cdn.sigstore.dev'].targets['trusted_root.json'],
        'base64'
      ).toString('utf8')
    )
  )
);

const portal = RECEIPT_SOURCES.find(
  (s) => s.repository === 'OpenINF/openinf.github.io'
) as ReceiptSource;

const check = (overrides: Partial<Parameters<typeof checkReceipt>[0]> = {}) =>
  checkReceipt({
    bundle: structuredClone(fixture.bundle),
    bundleUrl: fixture.bundleUrl,
    source: portal,
    sha: fixture.sha,
    digest: fixture.digest,
    trust,
    ...overrides,
  });

describe('checkReceipt', () => {
  test('the fixture is the commit object it says it is', () => {
    strictEqual(
      commitObjectDigest(Buffer.from(fixture.commitObject, 'base64')),
      fixture.digest
    );
  });

  test('reads a receipt that checks out', () => {
    const receipt = check();

    strictEqual(
      receipt.predicateType,
      'https://open.inf.is/receipts/change/v0.2'
    );
    strictEqual(receipt.predicate?.commit.sha, fixture.sha);
    strictEqual(receipt.predicate?.pullRequest?.number, 1956);
    strictEqual(receipt.attestationId, '79657074');
    strictEqual(receipt.logIndex, '4341477340');
    match(receipt.loggedAt, /^2026-12-11T/);
  });

  test('refuses a statement changed after signing', () => {
    const bundle = structuredClone(fixture.bundle);
    const statement = JSON.parse(
      Buffer.from(bundle.dsseEnvelope.payload, 'base64').toString('utf8')
    );

    statement.predicate.pullRequest.title = 'something else';
    bundle.dsseEnvelope.payload = Buffer.from(
      JSON.stringify(statement)
    ).toString('base64');

    throws(
      () => check({ bundle }),
      (error: Error) => !(error instanceof ForeignSignerError)
    );
  });

  test('calls a receipt signed for another repository foreign', () => {
    const sdk = RECEIPT_SOURCES.find(
      (s) => s.repository === 'OpenINF/sdk'
    ) as ReceiptSource;

    throws(() => check({ source: sdk }), ForeignSignerError);
  });

  test('calls another workflow’s receipt foreign even when it does not verify', () => {
    const sdk = RECEIPT_SOURCES.find(
      (s) => s.repository === 'OpenINF/sdk'
    ) as ReceiptSource;
    const bundle = structuredClone(fixture.bundle);

    bundle.dsseEnvelope.payload = Buffer.from('{}').toString('base64');

    throws(() => check({ bundle, source: sdk }), ForeignSignerError);
  });

  test('calls another workflow’s receipt foreign even when its timestamp cannot be read', () => {
    const sdk = RECEIPT_SOURCES.find(
      (s) => s.repository === 'OpenINF/sdk'
    ) as ReceiptSource;
    const bundle = structuredClone(fixture.bundle);

    bundle.verificationMaterial.timestampVerificationData = {
      rfc3161Timestamps: [
        { signedTimestamp: Buffer.from('not a timestamp').toString('base64') },
      ],
    };

    throws(() => check({ bundle, source: sdk }), ForeignSignerError);
  });

  test('calls another workflow’s receipt foreign even when its shape is not one this library takes', () => {
    const sdk = RECEIPT_SOURCES.find(
      (s) => s.repository === 'OpenINF/sdk'
    ) as ReceiptSource;
    const bundle = structuredClone(fixture.bundle);

    // A v0.3 bundle must carry an inclusion proof with a checkpoint.
    delete bundle.verificationMaterial.tlogEntries[0]?.inclusionProof;

    throws(() => check({ bundle, source: sdk }), ForeignSignerError);
    throws(
      () => check({ bundle }),
      (error: Error) => !(error instanceof ForeignSignerError)
    );
  });

  test('calls the same workflow on another branch foreign', () => {
    throws(
      () => check({ source: { ...portal, branch: 'main' } }),
      ForeignSignerError
    );
  });

  test('refuses a receipt about another commit object', () => {
    throws(
      () => check({ digest: '0'.repeat(64) }),
      (error: Error) =>
        !(error instanceof ForeignSignerError) &&
        /subject digest/.test(error.message)
    );
  });

  test('refuses a receipt that names another commit', () => {
    throws(() => check({ sha: '1'.repeat(40) }), /another commit/);
  });
});

describe('losslessJson', () => {
  test('keeps every digit of a number past 2^53', () => {
    const payload = Buffer.from(
      '{"predicate":{"id":12345678901234567890,"ratio":0.1,"n":7}}'
    );

    strictEqual(
      losslessJson(payload),
      '{\n  "id": 12345678901234567890,\n  "ratio": 0.1,\n  "n": 7\n}'
    );
  });
});

describe('receiptPolicy', () => {
  test('matches the signer’s name exactly, dots and all', () => {
    const name = receiptPolicy(portal).subjectAlternativeName as RegExp;
    const exact =
      'https://github.com/OpenINF/openinf.github.io/.github/workflows/change-receipt.yml@refs/heads/live';

    ok(name.test(exact));
    ok(!name.test(exact.replace('openinf.github', 'openinf-github')));
    ok(!name.test(`${exact}-evil`));
    ok(!name.test(`x${exact}`));
  });

  test('encodes extension values the way the certificate does', () => {
    strictEqual(
      derUtf8String('refs/heads/live').toString('hex'),
      `0c0f${Buffer.from('refs/heads/live').toString('hex')}`
    );

    const long = 'x'.repeat(200);

    strictEqual(derUtf8String(long).subarray(0, 3).toString('hex'), '0c81c8');
  });
});

describe('attestationIdFrom', () => {
  test('reads the number at the end of the bundle’s address', () => {
    strictEqual(attestationIdFrom(fixture.bundleUrl), '79657074');
    strictEqual(
      attestationIdFrom(`${fixture.bundleUrl}?se=x&sig=y`),
      '79657074'
    );
  });

  test('gives null for anything else', () => {
    strictEqual(attestationIdFrom(undefined), null);
    strictEqual(attestationIdFrom('not a url'), null);
    strictEqual(attestationIdFrom('https://example.org/bundle'), null);
  });
});

describe('pages', () => {
  const receipt = (): CheckedReceipt => check();

  test('escapes every value a person typed', () => {
    const r = receipt();
    const predicate = r.predicate;

    ok(predicate?.pullRequest);
    predicate.pullRequest.title = '<script>alert(1)</script>';
    predicate.pullRequest.url = 'javascript:alert(1)';
    predicate.declared.trailers.push({ token: 'X"', value: '<img src=x>' });
    r.predicateJson = '{"title": "</code><script>alert(2)</script>"}';

    const html = renderCommitPage(
      portal,
      {
        sha: fixture.sha,
        subject: '<b>hi</b>',
        committedAt: '',
        beforeSigning: false,
        receipts: [r],
      },
      '2026-12-12T00:00:00Z'
    );

    ok(!html.includes('<script>'));
    ok(!html.includes('<img'));
    ok(!html.includes('<b>hi'));
    ok(!html.includes('javascript:'));
    ok(html.includes('&lt;script&gt;'));
    ok(html.includes('&lt;/code&gt;&lt;script&gt;alert(2)'));
  });

  test('names the checks a reader can run, for this commit', () => {
    const html = renderCommitPage(
      portal,
      {
        sha: fixture.sha,
        subject: 's',
        committedAt: '',
        beforeSigning: false,
        receipts: [receipt()],
      },
      '2026-12-12T00:00:00Z'
    );

    ok(
      html.includes(
        `cat-file commit ${fixture.sha} &gt; &quot;$commit_file&quot; ||\n  rm -f &quot;$commit_file&quot;\n`
      )
    );
    ok(html.includes('gh attestation verify &quot;$commit_file&quot;'));
    // Every block stops if the object was not written whole.
    strictEqual(
      html.split('test -f &quot;$commit_file&quot; &amp;&amp;').length,
      4
    );
    ok(html.includes('leaves out the commit queue’s own <code>Land</code>'));
    ok(html.includes('--source-ref refs/heads/live'));
    ok(html.includes('https://search.sigstore.dev/?logIndex=4341477340'));
    ok(
      html.includes(
        'https://github.com/OpenINF/openinf.github.io/attestations/79657074'
      )
    );
  });

  test('shows whether the landed tree matches the PR head tree when present', () => {
    const render = (r: CheckedReceipt) =>
      renderCommitPage(
        portal,
        {
          sha: fixture.sha,
          subject: 's',
          committedAt: '',
          beforeSigning: false,
          receipts: [r],
        },
        '2026-12-12T00:00:00Z'
      );

    const legacy = render(receipt());
    ok(!legacy.includes('<dt>Head tree</dt>'));
    ok(!legacy.includes('tree matches'));
    ok(!legacy.includes('tree differs'));

    const matched = receipt();
    ok(matched.predicate?.pullRequest);
    matched.predicate.pullRequest.headTree = '1'.repeat(40);
    matched.predicate.checks.treeMatched = true;
    const matchedHtml = render(matched);
    ok(
      matchedHtml.includes(
        `<dt>Head tree</dt><dd><code>${'1'.repeat(40)}</code></dd>`
      )
    );
    ok(matchedHtml.includes('landed commit’s tree matches'));

    const differed = receipt();
    ok(differed.predicate?.pullRequest);
    differed.predicate.pullRequest.headTree = '9'.repeat(40);
    differed.predicate.checks.treeMatched = false;
    const differedHtml = render(differed);
    ok(
      differedHtml.includes(
        `<dt>Head tree</dt><dd><code>${'9'.repeat(40)}</code></dd>`
      )
    );
    ok(differedHtml.includes('landed commit’s tree differs'));
  });

  test('tells a commit from before receipts apart from a missed one', () => {
    const html = renderRepositoryPage({
      ...portal,
      commits: [
        {
          sha: '3'.repeat(40),
          subject: 'missed',
          committedAt: '',
          beforeSigning: false,
          receipts: [],
        },
        {
          sha: '4'.repeat(40),
          subject: 'early',
          committedAt: '',
          beforeSigning: true,
          receipts: [],
        },
      ],
    });

    match(html, /missed<\/td>\n?<td>none</);
    match(html, /early<\/td>\n?<td>landed before receipts</);
  });

  test('says when a repository signs nothing yet', () => {
    const sdk = RECEIPT_SOURCES.find(
      (s) => s.repository === 'OpenINF/sdk'
    ) as ReceiptSource;

    match(
      renderRepositoryPage({ ...sdk, firstReceipt: null, commits: [] }),
      /does not sign change receipts yet/
    );
  });

  test('gives each receipted commit a page and each receipt a bundle', () => {
    const repository: ReceiptRepository = {
      ...portal,
      commits: [
        {
          sha: fixture.sha,
          subject: 's',
          committedAt: '',
          beforeSigning: false,
          receipts: [
            { ...receipt(), bundleJson: '{"n":1}' },
            { ...receipt(), bundleJson: '{"n":2}' },
          ],
        },
        {
          sha: '2'.repeat(40),
          subject: 't',
          committedAt: '',
          beforeSigning: false,
          receipts: [],
        },
      ],
    };
    const pages = receiptPages({
      fetchedAt: '2026-12-12T00:00:00Z',
      repositories: [repository],
    });

    strictEqual(pages.commits.length, 1);
    strictEqual(pages.commits[0]?.url, `/receipts/portal/${fixture.sha}/`);
    strictEqual(pages.bundles.length, 2);
    for (const n of [1, 2]) {
      strictEqual(
        pages.bundles[n - 1]?.url,
        `/receipts/portal/${fixture.sha}/receipt-${n}.sigstore.json`
      );
      strictEqual(pages.bundles[n - 1]?.json, `{"n":${n}}`);
    }
    strictEqual(pages.repositories[0]?.url, '/receipts/portal/');
  });

  test('finds the newest receipted commit across repositories', () => {
    const commit = (sha: string, committedAt: string, signed = true) => ({
      sha: sha.repeat(40),
      subject: `subject ${sha}`,
      committedAt,
      beforeSigning: false,
      receipts: signed ? [receipt()] : [],
    });
    const pages = receiptPages({
      fetchedAt: '2026-12-12T00:00:00Z',
      repositories: [
        { ...portal, commits: [commit('1', '2026-12-10T00:00:00Z')] },
        {
          ...portal,
          name: 'SDK',
          // The later moment, though its text sorts first; the unsigned one
          // is later still.
          commits: [
            commit('3', '2026-12-11T00:00:00Z', false),
            commit('2', '2026-12-09T23:00:00-05:00'),
          ],
        },
      ],
    });

    strictEqual(pages.latest?.subject, 'subject 2');
    strictEqual(pages.latest.name, 'SDK');
    // Counted by hand in the fixture: ten runs and four statuses.
    strictEqual(pages.latest.summary?.checksPassed, 14);
    strictEqual(pages.latest.summary.aiReview, 'coderabbitai');
    deepStrictEqual(pages.latest.summary.aiHelp, [
      'Claude-Code:claude-opus-5-5',
    ]);
    // The address stays in the receipt; the home page has no use for it.
    deepStrictEqual(pages.latest.summary.signedOffBy, ['Derek Lewis']);
    strictEqual(
      receiptPages({ fetchedAt: null, repositories: [] }).latest,
      undefined
    );
  });

  test('gives each bundle a command with its own version', () => {
    const v1 = {
      ...receipt(),
      predicateType: 'https://open.inf.is/receipts/change/v0.1',
    };
    const html = renderCommitPage(
      portal,
      {
        sha: fixture.sha,
        subject: 's',
        committedAt: '',
        beforeSigning: false,
        receipts: [v1, receipt()],
      },
      '2026-12-12T00:00:00Z'
    );

    match(
      html,
      /--bundle receipt-1\.sigstore\.json \\\n {2}--repo \S+ \\\n {2}--predicate-type https:\/\/open\.inf\.is\/receipts\/change\/v0\.1 /
    );
    // One block per bundle, so either can be checked alone.
    match(
      html,
      /<pre><code class="language-bash">test -f &quot;\$commit_file&quot; &amp;&amp;\ngh attestation verify &quot;\$commit_file&quot; \\\n {2}--bundle receipt-2\.sigstore\.json/
    );
    match(
      html,
      /--bundle receipt-2\.sigstore\.json \\\n {2}--repo \S+ \\\n {2}--predicate-type https:\/\/open\.inf\.is\/receipts\/change\/v0\.2 /
    );
  });

  test('quotes what a shell would split', () => {
    strictEqual(
      shellQuote('https://open.inf.is/receipts/change/v0.2'),
      'https://open.inf.is/receipts/change/v0.2'
    );
    strictEqual(shellQuote('https://x/?a=1&b=2'), "'https://x/?a=1&b=2'");
    strictEqual(shellQuote("it's"), `'it'\\''s'`);
  });

  test('keeps paths that only look local off the page', () => {
    ok(!isSafeHref('/\\evil.example/'));
    ok(!isSafeHref('/\t/evil.example/'));
    ok(isSafeHref('/receipts/portal/'));
  });

  test('links only where a reader can safely go', () => {
    strictEqual(link('#verify', 'x'), '<a href="#verify">x</a>');
    strictEqual(link('/receipts/', 'x'), '<a href="/receipts/">x</a>');
    strictEqual(
      link('https://github.com/', 'x'),
      '<a href="https://github.com/">x</a>'
    );
    strictEqual(link('//evil.example/', 'x'), 'x');
    strictEqual(link('javascript:alert(1)', 'x'), 'x');
    strictEqual(link('http://example.org/', 'x'), 'x');
  });

  test('shows times in UTC, and anything else as it came', () => {
    match(time('2026-12-11T04:54:08+00:00'), />2026-12-11 04:54 UTC</);
    strictEqual(time(''), '');
    strictEqual(time('<soon>'), '&lt;soon&gt;');
  });
});
