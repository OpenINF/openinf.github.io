/**
 * The code on the home page. It lives here because the page is HTML, where a
 * formatter would reflow it. The `highlightCode` filter colors it.
 */
export default {
  guards: `validateInteger(80, 'port');
// passes, and narrows to a number

validateInteger(80.5, 'port');
// OutOfRangeError: The value of "port"
// is out of range. It must be an
// integer. Received 80.5`,
  errors: `throw new InvalidArgTypeError(
  'port', 'number', '80'
);
// InvalidArgTypeError
// [ERR_INVALID_ARG_TYPE]: The "port"
// argument must be of type "number".
// Received type "string" ("80")`,
  objects: `deepMerge(
  { log: { level: 1 } },
  { log: { color: true } }
);
// { log: { level: 1, color: true } }`,
  text: `ellipsify('Loading');
// 'Loading…', or 'Loading...'
// where Unicode won't show`,
  install: 'npm install @openinf/util',
};
