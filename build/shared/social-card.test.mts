/**
 * @file Tests for drawing the image shown beside a link to a page.
 * @author The OpenINF Authors & Friends
 * @license MIT OR Apache-2.0 OR BlueOak-1.0.0
 * @module {type ES6Module} build/shared/social-card.test
 */

import {
  deepStrictEqual,
  match,
  notStrictEqual,
  ok,
  strictEqual,
} from 'node:assert/strict';
import { describe, test } from 'node:test';
import {
  layOutSocialCard,
  renderSocialCard,
  socialCardName,
} from '@openinf/portal/build/social-card';

/**
 * Reads the words off a card, one entry to each line of type.
 * @param {string} layout The card to read.
 * @returns {string[]} The lines, the logo's name last.
 */
const linesOf = (layout: string) =>
  [...layout.matchAll(/<text [^>]*>([^<]*)<\/text>/g)].map(([, text]) => text);

describe('layOutSocialCard', () => {
  test('sets the title and the line under it', () => {
    deepStrictEqual(
      linesOf(
        layOutSocialCard({
          title: 'Here We Are',
          line: 'August 18, 2026',
        })
      ),
      ['Here We Are', 'August 18, 2026', 'OpenINF']
    );
  });

  test('breaks a long title over at most three lines and keeps every word', () => {
    const title =
      'Prefer People-First Language When Appropriate, and Ask When Unsure';
    const lines = linesOf(layOutSocialCard({ title })).slice(0, -1);

    ok(lines.length > 1 && lines.length <= 3);
    strictEqual(lines.join(' '), title);
  });

  test('leaves out a line too long to fit under the title', () => {
    const line = 'More than anybody would read on a card. '.repeat(8);

    deepStrictEqual(linesOf(layOutSocialCard({ title: 'A', line })), [
      'A',
      'OpenINF',
    ]);
  });

  test('sets a line of two long words, which can only break once', () => {
    const word = 'W'.repeat(20);

    deepStrictEqual(
      linesOf(layOutSocialCard({ title: 'A', line: `${word} ${word}` })),
      ['A', word, word, 'OpenINF']
    );
  });

  test('leaves out a line with a word too long for it', () => {
    const word = 'W'.repeat(40);

    deepStrictEqual(
      linesOf(layOutSocialCard({ title: 'A', line: `${word} ${word}` })),
      ['A', 'OpenINF']
    );
  });

  test('shows entities as characters and keeps a type parameter', () => {
    deepStrictEqual(
      linesOf(
        layOutSocialCard({ title: 'Guard<T> &middot; 2', line: "It's & more" })
      ),
      ['Guard&lt;T&gt; · 2', 'It’s &amp; more', 'OpenINF']
    );
  });
});

describe('socialCardName', () => {
  const card = { title: 'One' };
  const nameOf = (changes = {}) =>
    socialCardName(layOutSocialCard({ ...card, ...changes }));

  test('is the same each time a page is built', () => {
    match(nameOf(), /^[0-9a-f]{16}\.png$/);
    strictEqual(nameOf(), nameOf());
  });

  test('changes with what the card says', () => {
    notStrictEqual(nameOf({ title: 'Two' }), nameOf());
    notStrictEqual(nameOf({ line: 'More' }), nameOf());
  });
});

describe('renderSocialCard', () => {
  test('makes a PNG of the size the page declares', () => {
    const png = renderSocialCard(layOutSocialCard({ title: 'A' }));

    strictEqual(png.toString('latin1', 1, 4), 'PNG');
    deepStrictEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630]);
  });
});
