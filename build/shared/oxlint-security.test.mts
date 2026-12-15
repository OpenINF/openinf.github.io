/**
 * @file Tests for the security lint that runs through oxlint.
 * @author The OpenINF Authors & Friends
 * @license MIT OR Apache-2.0 OR BlueOak-1.0.0
 * @module {type ES6Module} build/shared/oxlint-security.test
 *
 * Runs oxlint with the repository's own security config on small files
 * written for the purpose. The rules are oxlint's and three ESLint plugins',
 * and their judgement is not retested here. What is tested is that each rule
 * the config names is loaded and runs, which a release of oxlint or of a
 * plugin could stop without a word, and that ordinary code passes.
 */

import { deepStrictEqual } from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { after, describe, test } from 'node:test';
import { fileURLToPath } from 'node:url';

const root = new URL('../../', import.meta.url);
const oxlint = new URL('node_modules/.bin/oxlint', root);
const config = new URL('.oxlintrc.security.json', root);
const scratch = mkdtempSync(join(tmpdir(), 'oxlint-security-'));

after(() => rmSync(scratch, { recursive: true, force: true }));

/**
 * Lints one snippet and lists the rules it broke.
 * @param {string} name A file name for the snippet.
 * @param {string} source The code to lint.
 * @returns {string[]} Each rule reported, once, in order.
 */
const lint = (name: string, source: string) => {
  const file = join(scratch, name);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, source);

  const run = spawnSync(
    fileURLToPath(oxlint),
    ['--config', fileURLToPath(config), '--format', 'json', file],
    { encoding: 'utf8' }
  );
  const report = JSON.parse(run.stdout) as {
    diagnostics: { code?: string; message: string }[];
  };

  return [
    ...new Set(report.diagnostics.map(({ code, message }) => code ?? message)),
  ];
};

describe('the security lint', () => {
  test('reports a pattern that backtracks in polynomial time', () => {
    deepStrictEqual(
      lint('trim.mjs', 'export const trim = /^\\s*(.+?)\\s*$/;\n'),
      ['regexp(no-super-linear-backtracking)']
    );
  });

  test('reports a pattern that moves over its input in quadratic time', () => {
    deepStrictEqual(lint('find.mjs', 'export const find = /a+b/;\n'), [
      'regexp(no-super-linear-move)',
    ]);
  });

  test('reports input written into the page as markup', () => {
    deepStrictEqual(
      lint(
        'dom.mjs',
        [
          'export const show = (el, text) => { el.innerHTML = text; };',
          "export const add = (el, text) => el.insertAdjacentHTML('beforeend', text);",
          '',
        ].join('\n')
      ),
      ['no-unsanitized(property)', 'no-unsanitized(method)']
    );
  });

  test('reports code built from strings at run time', () => {
    deepStrictEqual(
      lint(
        'eval.mjs',
        [
          'export const run = (code) => eval(code);',
          "export const later = (name) => setTimeout('go(' + name + ')', 1);",
          'export const make = (code) => new Function(code);',
          "export const link = 'javascript:void(0)';",
          '',
        ].join('\n')
      ),
      [
        'eslint(no-eval)',
        'eslint(no-implied-eval)',
        'eslint(no-new-func)',
        'eslint(no-script-url)',
      ]
    );
  });

  test('allows tests to build functions and dangerous URLs on purpose', () => {
    deepStrictEqual(
      lint(
        'test/make.mjs',
        [
          "export const make = () => new Function('');",
          "export const link = 'javascript:alert(1)';",
          '',
        ].join('\n')
      ),
      []
    );
  });

  test('reports text whose direction is reordered on screen', () => {
    // Built at run time, so this file does not itself hold the character.
    const flip = String.fromCodePoint(0x20_2e);

    deepStrictEqual(
      lint('bidi.mjs', `export const role = 'user'; // ${flip} admin\n`),
      ['security(detect-bidi-characters)']
    );
  });

  test('reports a name that renders as blank space', () => {
    // Built at run time, so this file does not itself hold the character.
    const blank = String.fromCodePoint(0x31_64);

    deepStrictEqual(
      lint('blank.mjs', `const ${blank} = 1;\nexport default ${blank};\n`),
      ['security(detect-invisible-characters)']
    );
  });

  test('says nothing about ordinary code', () => {
    deepStrictEqual(
      lint(
        'fine.mjs',
        [
          'export const show = (el, text) => { el.textContent = text; };',
          'export const later = (go) => setTimeout(go, 1);',
          'export const value = /^[ \\t]*(\\S.*)?$/;',
          '',
        ].join('\n')
      ),
      []
    );
  });
});
