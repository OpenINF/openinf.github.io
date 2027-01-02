/**
 * @file Tests for the rules in the 3.0 release post and what the SDK answers.
 * @author The OpenINF Authors & Friends
 * @license MIT OR Apache-2.0 OR BlueOak-1.0.0
 * @module {type ES6Module} build/shared/release-demos.test
 */

import { deepStrictEqual, strictEqual } from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { describe, test } from 'node:test';
import { releaseDemos } from '@openinf/portal/build/release-demos';
// @ts-expect-error: a script for the browser, which has no declarations.
import { answer, start } from '../../_assets/js/clean-demo.mjs';

describe('release post examples', () => {
  test('say what the SDK says', () => {
    deepStrictEqual(releaseDemos.rules[0], {
      code: 'and(isInteger, isPositive)',
      type: 'number',
      passes: false,
      error: {
        before: 'Expected “quantity” to ',
        words: 'be an integer and be a positive number',
        after: ' but received: -1',
      },
    });
  });

  test('end on the rule that passes', () => {
    const passing = releaseDemos.rules.map(({ passes }) => passes);

    strictEqual(passing.indexOf(true), passing.length - 1);
  });

  test('all have a place in the post', async () => {
    const folder = 'collections/_posts';
    const [layout, first, second] = await Promise.all([
      readFile('_layouts/news-item.liquid', 'utf8'),
      readFile(`${folder}/2026-12-28-announcing-openinf-sdk-3-0.md`, 'utf8'),
      readFile(`${folder}/2027-01-01-announcing-openinf-sdk-3-2.md`, 'utf8'),
    ]);
    /** The panels a post asks for. */
    const placesIn = (post: string) =>
      post.match(/^<!-- demo: .+ -->$/gm) ?? [];

    strictEqual(placesIn(first).length, 4);
    strictEqual(placesIn(second).length, 3);
    for (const place of [...placesIn(first), ...placesIn(second)]) {
      strictEqual(layout.includes(place), true);
    }
  });
});

describe('data to clean in the 3.2 post', () => {
  /** What became of each field. */
  const statesOf = (typed: Record<string, string>) =>
    answer(typed).rows.map(({ state }: { state: string }) => state);

  test('starts with one field of each kind', () => {
    deepStrictEqual(statesOf(start), [
      'filled',
      'converted',
      'filled',
      'left-out',
    ]);
    strictEqual(
      answer(start).value,
      "{ host: 'localhost', port: 3000, verbose: false }"
    );
    strictEqual(answer(start).issues, null);
  });

  test('gives back nothing while a field is wrong', () => {
    const { rows, value, issues } = answer({ ...start, port: '99999' });

    strictEqual(value, null);
    strictEqual(
      issues,
      'port: Expected value to be an integer from 1 to 65535'
    );
    deepStrictEqual(rows[1], {
      name: 'port',
      state: 'refused',
      value: '',
      note: 'Expected value to be an integer from 1 to 65535',
    });
    strictEqual(rows[0].state, 'held');
  });

  test('lists every broken rule together when two fields are wrong', () => {
    const { value, issues } = answer({
      ...start,
      port: '99999',
      verbose: 'maybe',
    });

    strictEqual(value, null);
    strictEqual(
      issues,
      [
        'port: Expected value to be an integer from 1 to 65535',
        'verbose: Expected value to be a boolean',
      ].join('\n')
    );
  });

  test('refuses a field that has to be there', () => {
    strictEqual(statesOf({ ...start, port: '' })[1], 'refused');
  });

  test('writes text that holds a quote as code', () => {
    strictEqual(
      answer({ ...start, host: "a'b\\" }).rows[0].value,
      "'a\\'b\\\\'"
    );
  });
});
