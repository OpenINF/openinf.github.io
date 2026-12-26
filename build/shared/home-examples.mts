/**
 * @file The calls on the home page, and what the SDK answers to each one.
 * @author The OpenINF Authors & Friends
 * @license MIT OR Apache-2.0 OR BlueOak-1.0.0
 * @module {type ES6Module} build/shared/home-examples
 *
 * The SDK writes the words and the messages while the site is built, so the
 * page shows what a caller would see. Only the calls are written by hand.
 */

import {
  assertValue,
  isNonEmptyString,
  isPlainObject,
  isPositiveInteger,
  isValidDate,
  // @ts-expect-error: a bundle, which has no declarations.
} from '../../_assets/js/vendor/openinf-sdk.min.mjs';

/** The guards, by the name a caller imports them under. */
const GUARDS = {
  isNonEmptyString,
  isPlainObject,
  isPositiveInteger,
  isValidDate,
};

/** One call to `assertValue`. */
type Call = {
  /** The guard's name. */
  guard: keyof typeof GUARDS;
  /** The value, as code. */
  text: string;
  /** The value. */
  value: unknown;
  /** What the value is called in the error. */
  name: string;
};

/** What the page shows for a call. */
type Example = {
  text: string;
  code: string;
  words: string;
  /** What stands on either side of the guard's words. Null if it passes. */
  error: { before: string; after: string } | null;
};

/** What each call checks. The last one passes. */
const CALLS: Call[] = [
  { guard: 'isPositiveInteger', text: '-3', value: -3, name: 'count' },
  { guard: 'isPlainObject', text: 'null', value: null, name: 'options' },
  {
    guard: 'isValidDate',
    text: 'new Date(NaN)',
    value: new Date(Number.NaN),
    name: 'startDate',
  },
  { guard: 'isNonEmptyString', text: "''", value: '', name: 'title' },
  { guard: 'isPositiveInteger', text: '42', value: 42, name: 'count' },
];

/**
 * Splits an error's message around the guard's own words.
 * @param {Error} error The error the SDK threw.
 * @param {string} words The guard's words.
 * @param {string} name What the value is called in the error.
 * @returns {{ before: string, after: string }} What stands on either side.
 */
function splitMessage(error: Error, words: string, name: string) {
  // The SDK picks the quotes by the locale, and the page must not depend on the
  // one of the machine that builds it.
  const message = error.message.replace(`"${name}"`, `“${name}”`);
  const start = message.indexOf(words);

  if (start === -1) throw error;

  return {
    before: message.slice(0, start),
    after: message.slice(start + words.length),
  };
}

/**
 * Makes one call, and says what the page shows for it.
 * @param {Call} call The call.
 * @returns {Example} The code, the guard's words, and the error, if any.
 */
function answer(call: Call): Example {
  const guard = GUARDS[call.guard];
  const shown: Example = {
    text: call.text,
    code: `assertValue(${call.guard}, ${call.text}, '${call.name}');`,
    words: guard.expectation,
    error: null,
  };

  try {
    assertValue(guard, call.value, call.name);
  } catch (error) {
    shown.error = splitMessage(error as Error, shown.words, call.name);
  }

  return shown;
}

/** The calls on the home page, answered. */
export const homeExamples = CALLS.map((call) => answer(call));
