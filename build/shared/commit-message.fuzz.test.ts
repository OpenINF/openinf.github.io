/**
 * @file Generated messages for the commit message rules.
 * @author The OpenINF Authors & Friends
 * @license MIT OR Apache-2.0 OR BlueOak-1.0.0
 * @module {type ES6Module} build/shared/commit-message.fuzz.test
 */

// Whoever opens a pull request writes the text these functions read, so they
// are tested on text nobody chose as well as on the examples beside this file.
// A failure prints the smallest message that causes it, and the seed to
// repeat it with.
//
// `.ts` and not `.mts`, because OpenSSF Scorecard looks for fast-check only in
// files with that extension.

import { deepStrictEqual, ok } from 'node:assert/strict';
import { describe, test } from 'node:test';
import {
  ACTIONS,
  CATEGORIES,
  checkSignOff,
  linesOf,
  readTrailers,
  TRAILER_ORDER,
  validateCommitMessage,
} from '@openinf/portal/build/commit-message';
import fc from 'fast-check';

/** The pieces the rules look for, which plain random text rarely contains. */
const piece = fc.oneof(
  fc.constantFrom(
    ...Object.keys(CATEGORIES),
    ...Object.keys(ACTIONS),
    ...TRAILER_ORDER,
    '：',
    ':',
    '\n',
    '\n\n',
    '\r\n',
    '\u2028',
    '\t',
    ' ',
    '-',
    '---',
    '[bot]',
    '<',
    '>',
    '@',
    'noreply@openai.com',
    '#1'
  ),
  fc.string({ unit: 'grapheme', maxLength: 8 })
);

const text = fc
  .array(piece, { maxLength: 40 })
  .map((pieces) => pieces.join(''));

/** A word that no rule has an opinion about. */
const word = fc.stringMatching(/^[b-y]{1,8}$/);

const person = fc
  .tuple(word, word)
  .map(([name, host]) => `Q${name} <q${name}@q${host}.example>`);

/** Trailers in the order the project uses, each at most once. */
const trailers = fc
  .record({
    'Co-authored-by': fc.option(person),
    'Signed-off-by': person,
    'Assisted-by': fc.option(
      fc.tuple(word, word).map(([agent, model]) => `${agent}:${model}`)
    ),
  })
  .map((values) =>
    Object.entries(values)
      .filter(([, value]) => value !== null)
      .map(([token, value]) => `${token}: ${value}`)
  );

describe('commit message rules, on generated text', () => {
  test('answer for any text, with no line break in a trailer', () => {
    fc.assert(
      fc.property(text, (message) => {
        ok(Array.isArray(validateCommitMessage(message)));
        ok(Array.isArray(checkSignOff(message, 'A <a@b.example>')));

        for (const trailer of readTrailers(message)) {
          ok(!trailer.includes('\n'));
        }
      })
    );
  });

  test('read a message the same however its lines end', () => {
    fc.assert(
      fc.property(text, (message) => {
        const unix = message.replaceAll('\r', '');
        const windows = unix.replaceAll('\n', '\r\n');

        deepStrictEqual(linesOf(windows), linesOf(unix));
        deepStrictEqual(
          validateCommitMessage(windows),
          validateCommitMessage(unix)
        );
      })
    );
  });

  test('accept every message that follows them', () => {
    fc.assert(
      fc.property(
        fc.constantFrom(...Object.keys(CATEGORIES)),
        fc.constantFrom('', ...Object.keys(ACTIONS)),
        fc.array(word, { minLength: 1, maxLength: 5 }),
        fc.array(fc.array(word, { minLength: 1, maxLength: 7 }), {
          maxLength: 4,
        }),
        trailers,
        (category, action, subject, body, block) => {
          const message = [
            `${category}${action}：${subject.join(' ')}`,
            ...body.map((words) => words.join(' ')),
            block.join('\n'),
          ].join('\n\n');

          deepStrictEqual(validateCommitMessage(message), []);
          deepStrictEqual(readTrailers(message), block);
        }
      )
    );
  });

  // A pattern that can match the same text in more than one way takes time
  // out of proportion to the length of a run it is handed. The run is put
  // where a trailer's value goes, since that is what the patterns read.
  test('read a long run of anything in reasonable time', () => {
    const runLength = 100_000;
    const limitMs = 4000;

    fc.assert(
      fc.property(
        fc.constantFrom(...TRAILER_ORDER, 'Other', ''),
        fc.constantFrom('', 'x', '[bot]', '<', 'a:b'),
        fc.oneof(fc.constantFrom(' ', '\t', '<', '[bot]', '-', ':'), piece),
        fc.oneof(fc.constantFrom('', 'x', '\u2028', '>'), piece),
        (token, before, repeated, after) => {
          const unit = repeated || ' ';
          const run = unit.repeat(Math.ceil(runLength / unit.length));
          const message = `x\n\n${token}:${before}${run}${after}`;
          const started = performance.now();

          validateCommitMessage(message);
          checkSignOff(message, 'A <a@b.example>');

          const took = performance.now() - started;

          ok(took < limitMs, `took ${Math.round(took)} ms`);
        }
      )
    );
  });
});
