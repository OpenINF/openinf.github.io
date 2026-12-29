/**
 * The code on the home page and the SDK page. It lives here because the pages
 * are HTML, where a formatter would reflow it. The `highlightCode` filter colors it.
 */
export default {
  guards: `validateInteger(80, 'port');
// passes, and narrows to a number

validateInteger(80.5, 'port');
// OutOfRangeError
// [ERR_OUT_OF_RANGE]: The value of
// “port” is out of range. It must be
// an integer. Received 80.5`,
  errors: `throw new InvalidArgTypeError(
  'port', 'number', '80'
);
// InvalidArgTypeError
// [ERR_INVALID_ARG_TYPE]: The “port”
// argument must be of type “number”.
// Received type “string” (“80”)`,
  objects: `deepMerge(
  { log: { level: 1 } },
  { log: { color: true } }
);
// { log: { level: 1, color: true } }`,
  text: `ellipsify('Loading');
// 'Loading…', or 'Loading...'
// where Unicode won't show`,
  compose: `import { assertValue } from '@openinf/assert';
import { and, isInteger, isPositive } from '@openinf/util';

const isPositiveInteger = and(isInteger, isPositive);

isPositiveInteger(3); // true

assertValue(isPositiveInteger, -3, 'count');
// AssertionError: Expected “count”
// to be an integer and be a positive
// number but received: -3`,
  install: 'npm install @openinf/util @openinf/assert',
};
