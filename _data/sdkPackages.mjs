/** The packages in the SDK, and what each is for. */
export default [
  {
    name: 'util',
    what: 'Guards, validators, and assertion helpers for every ECMAScript primitive. Most projects want this one and nothing else.',
  },
  {
    name: 'util-types',
    what: 'Type predicates, down to exotic objects and internal slots.',
  },
  {
    name: 'util-object',
    what: 'Merge, clone, mix in, and omit, with guards for fundamental objects.',
  },
  {
    name: 'util-array',
    what: 'Array helpers, and guards for typed arrays.',
  },
  {
    name: 'assert',
    what: 'Assertions that narrow a type and say what they expected, and isDeepEqual for comparing by value.',
  },
  {
    name: 'util-core',
    what: 'The language types and the guard vocabulary the rest are written in.',
  },
  {
    name: 'util-number',
    what: 'Integers, their sign and ranges, and Number and BigInt objects.',
  },
  {
    name: 'util-errors',
    what: 'Error classes modeled on the Node.js core error codes.',
  },
  {
    name: 'util-date',
    what: 'Date objects, whether they hold a valid time, and Temporal types.',
  },
  {
    name: 'util-text',
    what: 'Text for terminals: quoting, color, ellipsis, and Markdown.',
  },
  {
    name: 'util-string',
    what: 'Guards for strings, regular expressions, and what a string holds.',
  },
  {
    name: 'gh-file-importer',
    what: 'Fetches files from GitHub repositories.',
  },
  {
    name: 'util-md-table',
    what: 'Reads a Markdown table into an array of row objects.',
  },
];
