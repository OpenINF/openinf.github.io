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
    const [layout, post] = await Promise.all([
      readFile('_layouts/news-item.liquid', 'utf8'),
      readFile(
        'collections/_posts/2026-12-28-announcing-openinf-sdk-3-0.md',
        'utf8'
      ),
    ]);
    const places = post.match(/^<!-- demo: .+ -->$/gm) ?? [];

    strictEqual(places.length, 4);
    for (const place of places) strictEqual(layout.includes(place), true);
  });
});
