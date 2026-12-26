/**
 * @file The rules in the 3.0 release post, and what the SDK answers for each.
 * @author The OpenINF Authors & Friends
 * @license MIT OR Apache-2.0 OR BlueOak-1.0.0
 * @module {type ES6Module} build/shared/release-demos
 *
 * The SDK writes the answers while the site is built, so the post shows what a
 * caller would see.
 */

import {
  and,
  assertValue,
  isInteger,
  isNull,
  isOneOf,
  isPositive,
  or,
  // @ts-expect-error: a bundle, which has no declarations.
} from '../../_assets/js/vendor/openinf-sdk.min.mjs';

/** The value every rule is asked about. */
const VALUE = -1;

/** What the value is called in the error. */
const NAME = 'quantity';

/** One way to define what a quantity is. */
type Rule = {
  /** The rule, as code. */
  code: string;
  /** What TypeScript takes a value that passes for. */
  type: string;
  /** The rule. */
  guard: (value: unknown) => boolean;
};

const RULES: Rule[] = [
  {
    code: 'and(isInteger, isPositive)',
    type: 'number',
    guard: and(isInteger, isPositive),
  },
  { code: 'isOneOf(1, 2, 3)', type: '1 | 2 | 3', guard: isOneOf(1, 2, 3) },
  {
    code: 'or(isPositive, isNull)',
    type: 'number | null',
    guard: or(isPositive, isNull),
  },
  { code: 'isInteger', type: 'number', guard: isInteger },
];

/**
 * Asks one rule about the value.
 * @param {Rule} rule The rule.
 * @returns {object} The rule, its answer, and its error in three parts, of
 *   which the middle one is the rule's own words. Null if the value passes.
 */
function ask({ code, type, guard }: Rule) {
  let error = null;

  try {
    assertValue(guard, VALUE, NAME);
  } catch (thrown) {
    // The SDK picks the quotes by the locale, and the page must not depend on the
    // one of the machine that builds it.
    const message = (thrown as Error).message.replace(`"${NAME}"`, `“${NAME}”`);
    const parts = /^(Expected “\w+” to )(.+)( but received: .+)$/.exec(message);

    if (parts === null) throw thrown;
    const [, before, words, after] = parts;

    error = { before, words, after };
  }

  return { code, type, passes: guard(VALUE), error };
}

/** The value, and every rule's answer. */
export const releaseDemos = {
  value: String(VALUE),
  rules: RULES.map((rule) => ask(rule)),
};
