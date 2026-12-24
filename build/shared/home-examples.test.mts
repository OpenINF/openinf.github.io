/**
 * @file Tests for the calls on the home page and what the SDK answers.
 * @author The OpenINF Authors & Friends
 * @license MIT OR Apache-2.0 OR BlueOak-1.0.0
 * @module {type ES6Module} build/shared/home-examples.test
 */

import { deepStrictEqual, ok, strictEqual } from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { describe, test } from 'node:test';
import { homeExamples as examples } from '@openinf/portal/build/home-examples';

describe('home page examples', () => {
  test('say what the SDK says', () => {
    deepStrictEqual(examples[0], {
      text: '-3',
      code: "assertValue(isPositiveInteger, -3, 'count');",
      words: 'be a positive integer',
      error: { before: 'Expected "count" to ', after: ' but received: -3' },
    });
  });

  test('end on a value that passes', () => {
    const passing = examples.map(({ error }) => error === null);

    strictEqual(passing.indexOf(true), examples.length - 1);
  });

  test('each have a style that shows them', async () => {
    const styles = await readFile('_assets/styles/_home.scss', 'utf8');

    ok(styles.includes(`from 1 through ${examples.length} {`));
  });
});
