/**
 * @file Tests for the XSS lint that runs through oxlint.
 * @author The OpenINF Authors & Friends
 * @license MIT OR Apache-2.0 OR BlueOak-1.0.0
 * @module {type ES6Module} build/shared/oxlint-plugin-xss.test
 *
 * Runs oxlint with the repository's own XSS config on small files written
 * for the purpose. The rule is eslint-plugin-xss's, and its judgement is not
 * retested here. What is tested is that oxlint loads it at all through the
 * adapter, which a release of either could break without a word, and that
 * the config keeps the cases that matter: the code that prompted the check
 * is reported, and the same code marked safe is not.
 */

import { deepStrictEqual, strictEqual } from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, describe, test } from 'node:test';
import { fileURLToPath } from 'node:url';

const root = new URL('../../', import.meta.url);
const oxlint = new URL('node_modules/.bin/oxlint', root);
const config = new URL('.oxlintrc.xss.json', root);
const scratch = mkdtempSync(join(tmpdir(), 'oxlint-xss-'));

after(() => rmSync(scratch, { recursive: true, force: true }));

/**
 * Lints one snippet and lists what was reported.
 * @param {string} name A file name for the snippet.
 * @param {string} source The code to lint.
 * @returns {string[]} Each report, as `rule: message`.
 */
const lint = (name: string, source: string) => {
  const file = join(scratch, name);
  writeFileSync(file, source);

  const run = spawnSync(
    fileURLToPath(oxlint),
    ['--config', fileURLToPath(config), '--format', 'json', file],
    { encoding: 'utf8' }
  );
  const report = JSON.parse(run.stdout) as {
    diagnostics: { code: string; message: string }[];
  };

  return report.diagnostics.map(({ code, message }) => `${code}: ${message}`);
};

// The footnote heading from the section headings pull request, as it was
// when it was first reported: renderer output with constants spliced in.
const footnotes = (marker: string) => `
export function addFootnotesHeading(md) {
  const footnotesOpenHtml = '<section class="footnotes">\\n';
  const footnotesHeadingHtml = '<h2 class="visually-hidden">Footnotes</h2>\\n';
  const openFootnotes = md.renderer.rules.footnote_block_open;
  md.renderer.rules.footnote_block_open = (...args) =>
    ${marker}openFootnotes(...args).replace(
      footnotesOpenHtml,
      footnotesOpenHtml + footnotesHeadingHtml
    );
}
`;

describe('the XSS lint', () => {
  test('reports HTML handed to a function not known to take it', () => {
    deepStrictEqual(lint('footnotes.mjs', footnotes('')), [
      "xss(no-mixed-html): HTML passed in to function 'openFootnotes(...args).replace'",
    ]);
  });

  test('accepts the same code once it is marked safe', () => {
    deepStrictEqual(lint('footnotes-safe.mjs', footnotes('/* safe */ ')), []);
  });

  test('reports input concatenated into markup', () => {
    const reports = lint(
      'concatenated.mjs',
      "export const card = (name) => '<b>' + name + '</b>';\n"
    );

    strictEqual(
      reports.includes(
        "xss(no-mixed-html): Unencoded input 'name' used in HTML context"
      ),
      true
    );
  });

  test('reports an assignment to location.href', () => {
    deepStrictEqual(
      lint(
        'redirect.mjs',
        'export const go = (to) => { location.href = to; };\n'
      ),
      [
        'xss(no-location-href-assign): Dangerous location.href assignment can lead to XSS. Please use escape(to) as a wrapper for escaping',
      ]
    );
  });

  test('says nothing about terminal output', () => {
    deepStrictEqual(
      lint('usage.mjs', "console.error('Usage: task <number>');\n"),
      []
    );
  });
});
