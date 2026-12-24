/**
 * @file Ranks the SDK's symbols against what a reader typed.
 * @author The OpenINF Authors & Friends
 * @license MIT OR Apache-2.0 OR BlueOak-1.0.0
 * @module {type ES6Module} assets/js/sdk-search
 */

// Fetched with the index the first time someone reaches for the search, so
// that a page which is only read never pays for either. It touches no page,
// which is what lets the tests run it in Node.

/**
 * @typedef {object} Entry One thing that can be found.
 * @property {string} name Its name, `isString()` or `Named.name`.
 * @property {string} kind What it is: `Function`, `Type`, `Package`.
 * @property {string} package The package it is documented under.
 * @property {string} url Its page.
 * @property {string} summary One sentence on what it does.
 * @property {{ takes: string[], gives: string }[]} [calls] How it is called.
 */

/** What may stand before a colon, and the kinds that it keeps. */
const FILTERS = new Map([
  ['class', ['Class']],
  ['const', ['Variable']],
  ['enum', ['Enum']],
  ['fn', ['Function', 'Method']],
  ['function', ['Function', 'Method']],
  ['interface', ['Interface']],
  ['package', ['Package']],
  ['pkg', ['Package']],
  ['type', ['Type', 'Interface']],
  ['var', ['Variable']],
]);

/**
 * How many single edits lie between two words, given up on past a limit. Two
 * neighbors swapped count as one, being the commonest slip there is.
 * @param {string} a One word.
 * @param {string} b The other.
 * @param {number} limit The most edits worth knowing about.
 * @returns {number} The distance, or `limit + 1` for anything beyond it.
 */
export function distance(a, b, limit) {
  if (Math.abs(a.length - b.length) > limit) return limit + 1;

  let before = [];
  let above = Array.from({ length: b.length + 1 }, (_, index) => index);

  for (let i = 1; i <= a.length; i += 1) {
    const row = [i];
    for (let j = 1; j <= b.length; j += 1) {
      const same = a[i - 1] === b[j - 1];
      let cost = Math.min(
        above[j] + 1,
        row[j - 1] + 1,
        above[j - 1] + (same ? 0 : 1)
      );
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        cost = Math.min(cost, before[j - 2] + 1);
      }
      row.push(cost);
    }
    if (Math.min(...row) > limit) return limit + 1;
    before = above;
    above = row;
  }

  return above[b.length];
}

/** The first letter of each word in a name: `gpd` in `getPropertyDescriptor`. */
const initialsOf = (name) =>
  name.replace(/(^[a-z]|[A-Z]|\d+)|./g, '$1').toLowerCase();

/**
 * How well a word fits a name if a letter or two of it is wrong.
 * @param {string} asked A lowercase word.
 * @param {string} own A symbol's own name, in lowercase.
 * @returns {number} A score, or 0 when it is too far off or too short to say.
 */
function scoreSlip(asked, own) {
  if (asked.length <= 3) return 0;
  const limit = asked.length > 6 ? 2 : 1;
  const edits = Math.min(
    distance(asked, own, limit),
    distance(asked, own.slice(0, asked.length), limit)
  );
  if (edits > limit) return 0;
  return 300 - edits * 20 - Math.min(Math.abs(own.length - asked.length), 9);
}

/**
 * How well one word of a query fits one entry.
 * @param {string} word A lowercase word.
 * @param {Entry} entry The entry.
 * @returns {number} A score, or 0 when it does not fit at all.
 */
function scoreWord(word, entry) {
  const bare = entry.name.replace(/\(\)$/, '');
  const name = bare.toLowerCase();
  // A member is found by its own name as readily as by its class's.
  const own = name.slice(name.lastIndexOf('.') + 1);
  const asked = word.replace(/\(\)?$/, '');
  if (asked === '') return 0;

  if (name === asked) return 1000;
  if (own === asked) return 900;
  if (name.startsWith(asked)) return 800 - (name.length - asked.length);
  if (own.startsWith(asked)) return 700 - (own.length - asked.length);

  const at = name.indexOf(asked);
  if (at !== -1) {
    // Where a word of the name starts, rather than in the middle of one.
    const starts = /[A-Z\d]/.test(bare[at]) || /[^a-z]/i.test(bare[at - 1]);
    return (starts ? 600 : 400) - (name.length - asked.length);
  }
  const member = bare.slice(bare.lastIndexOf('.') + 1);
  const initials = [initialsOf(bare), initialsOf(member)];
  if (asked.length > 1 && initials.some((all) => all.startsWith(asked))) {
    return 550;
  }
  if (entry.package.toLowerCase().includes(asked)) return 250;

  const slip = scoreSlip(asked, own);
  if (slip > 0) return slip;
  if (asked.length > 2 && entry.summary.toLowerCase().includes(asked)) {
    return 100;
  }

  return 0;
}

/** What a type is made of. What a property is called has a colon after it. */
const TYPE_TOKENS =
  /('(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|[\w$]+)(\s*(?:\?\s*)?:)?|=>|[^\s\w$]/g;

const CLOSERS = new Map([
  ['(', ')'],
  ['<', '>'],
  ['[', ']'],
  ['{', '}'],
]);

/** Words with a type after them, so that brackets next to them are a tuple. */
const OPERATORS = new Set([
  'asserts',
  'extends',
  'in',
  'infer',
  'is',
  'keyof',
  'readonly',
]);

/**
 * Reads the types up to a closing bracket, or to the end where it is missing.
 * @param {Iterator<RegExpMatchArray>} tokens What is left to read.
 * @param {string} [closer] The bracket to stop at.
 * @returns {{ own: string[], held: string[] }} The types there, and what they
 *   are made of.
 */
const readTypes = (tokens, closer) => {
  const all = { own: [], held: [] };
  let own = [];
  let held = [];
  // Where the type just read starts among them, for the brackets behind it.
  let start = -1;
  // What the functions around the type being read take, the outermost first.
  let takes = [];
  // The parts of conditional types around the type being read, each with what
  // was read before it. A function in one part does not reach into the next.
  const parts = [];

  /** Adds types that stand here, for the brackets behind them to act on. */
  const add = (...words) => {
    start = own.length;
    own.push(...words);
  };

  /** Starts over, for what comes next to be read apart from the rest. */
  const clear = () => {
    own = [];
    held = [];
    start = -1;
    takes = [];
  };

  /**
   * Ends the functions being read. What a function takes and returns is not a
   * type that stands there.
   */
  const endFunctions = () => {
    for (const taken of takes.reverse()) {
      held = [
        ...taken.map((type) => `(${type})`),
        ...[...own, ...held].map((type) => `=>${type}`),
      ];
      own = ['$function'];
    }
    start = -1;
    takes = [];
  };

  /** Starts the part of a conditional type behind the token that opens it. */
  const startPart = (opener) => {
    parts.push({ opener, own, held, takes });
    clear();
  };

  /** Ends the innermost part, and goes on with what is around it. */
  const endPart = () => {
    endFunctions();
    const around = parts.pop();
    own = [...around.own, ...own];
    held = [...around.held, ...held];
    takes = around.takes;
  };

  /** Ends a member. The members beside it are no part of it. */
  const endMember = () => {
    while (parts.length > 0) endPart();
    endFunctions();
    all.own.push(...own);
    all.held.push(...held);
    clear();
  };

  /** Whether a conditional type has yet to come to its colon. */
  const isColonDue = () => parts.some(({ opener }) => opener === '?');

  /** Goes on to what a conditional type is otherwise. */
  const startOtherwise = () => {
    while (parts.at(-1).opener !== '?') endPart();
    endPart();
    startPart(':');
  };

  /** Reads what is in brackets, and adds what they make of it. */
  const addBrackets = (opener) => {
    const inner = readTypes(tokens, CLOSERS.get(opener));
    const types = [...inner.own, ...inner.held];
    if (opener === '(') {
      add(...inner.own);
      held.push(...inner.held);
    } else if (opener === '[' && types.length === 0 && start !== -1) {
      // An array of either is an array of one or an array of the other.
      own.push(...own.splice(start).map((type) => `${type}[]`));
    } else {
      held.push(...types);
      // These have no name of their own to carry an array.
      if (opener === '{') add('$object');
      if (opener === '[' && start === -1) add('$tuple');
    }
  };

  for (;;) {
    const { done, value } = tokens.next();
    if (done || value[0] === closer) break;
    const [token, word, colon] = value;

    if (colon !== undefined && !isColonDue()) {
      start = -1;
    } else if (word !== undefined) {
      // Either kind of quotes makes the same literal, and either case another.
      const isLiteral = /^['"]/.test(word);
      add(isLiteral ? `'${word.slice(1, -1)}` : word.toLowerCase());
      if (OPERATORS.has(word)) start = -1;
      if (word === 'extends') startPart(word);
      if (colon !== undefined) startOtherwise();
    } else if (CLOSERS.has(token)) {
      addBrackets(token);
    } else if (token === ',' || token === ';') {
      endMember();
    } else if (token === '=>') {
      takes.push([...own, ...held]);
      own = [];
      held = [];
      start = -1;
    } else if (token === '?') {
      while (parts.at(-1)?.opener === 'extends') endPart();
      startPart(token);
    } else if (token === ':' && isColonDue()) {
      startOtherwise();
    } else {
      start = -1;
    }
  }

  endMember();
  return all;
};

/**
 * The words of a type, so that `string` is found in `string | undefined`. A
 * literal is a word of its own, apart from a type it may spell.
 */
const wordsOf = (type) => {
  const { own, held } = readTypes(type.matchAll(TYPE_TOKENS));

  return [...own, ...held];
};

/**
 * How many brackets are open after each character of a query. Everything in a
 * quoted literal counts as inside one.
 */
const depthsOf = (text) => {
  let depth = 0;
  let quote = '';
  return Array.from({ length: text.length }, (_none, at) => {
    const char = text[at];
    if (quote !== '') {
      if (char === quote && text[at - 1] !== '\\') quote = '';
      return depth + 1;
    }
    if (char === '"' || char === "'") {
      quote = char;
      return depth + 1;
    }
    // The end of an arrow closes nothing.
    const isArrow = char === '>' && /[-=]/.test(text[at - 1]);
    if ('<[{('.includes(char)) depth += 1;
    else if ('>]})'.includes(char) && !isArrow) depth = Math.max(depth - 1, 0);
    return depth;
  });
};

/**
 * Where the arrow between the arguments and the result is. `=>` is one too,
 * unless it belongs to a function among the types.
 */
const arrowIn = (text) => {
  const depths = depthsOf(text);
  for (const arrow of ['->', '=>']) {
    let at = text.indexOf(arrow);
    while (at !== -1) {
      if (depths[at] === 0) return at;
      at = text.indexOf(arrow, at + 1);
    }
  }
  // The brackets may not all be typed yet.
  return text.search(/[-=]>/);
};

/**
 * Splits a list of types at the commas between them, and not at one inside
 * `Record<string, unknown>`. Parentheses around the whole list are not part of
 * a type.
 */
const splitTypes = (list) => {
  const depths = depthsOf(list);
  const isWrapped =
    list.startsWith('(') && depths.indexOf(0) === list.length - 1;
  if (isWrapped) return splitTypes(list.slice(1, -1).trim());

  const types = [''];
  for (const [at, depth] of depths.entries()) {
    if (list[at] === ',' && depth === 0) types.push('');
    else types[types.length - 1] += list[at];
  }
  return types;
};

/** What a guard or an assertion returns, or undefined for any other type. */
const returnsOf = (type) => {
  if (/^asserts\b/.test(type)) return 'void';
  return /^\w+\s+is\s/.test(type) ? 'boolean' : undefined;
};

/**
 * Whether a type satisfies what was asked for. A guard returns a boolean and
 * an assertion returns nothing. What else their types say counts only when a
 * guard or an assertion is what was asked for, so `string` does not find
 * something that says whether it has one.
 */
const fits = (asked, type) => {
  const returns = returnsOf(type);
  const isPredicateAsked = returnsOf(asked) !== undefined;
  if (isPredicateAsked && returnsOf(asked) !== returns) return false;

  const words =
    returns === undefined || isPredicateAsked ? wordsOf(type) : [returns];

  return wordsOf(asked).every((word) => words.includes(word));
};

/**
 * Whether there is an argument for every type asked for. The order of the
 * question does not matter: a type that finds its arguments taken has the
 * types that took them look for others.
 */
const takesAll = (asked, types) => {
  const takenBy = new Map();
  /** Finds an argument for a type, moving others where that makes room. */
  const place = (type, tried) =>
    types.some((other, at) => {
      if (tried.has(at) || !fits(type, other)) return false;
      tried.add(at);
      if (takenBy.has(at) && !place(takenBy.get(at), tried)) return false;
      takenBy.set(at, type);
      return true;
    });

  return asked.every((type) => place(type, new Set()));
};

/**
 * Whether a function can be called the way a query describes. The order of
 * the arguments is not part of the question.
 * @param {string[]} takes Types it has to accept.
 * @param {string} gives The type it has to return, or an empty string.
 * @param {Entry} entry The entry.
 * @returns {number} A score, or 0.
 */
function scoreCall(takes, gives, entry) {
  let best = 0;

  for (const call of entry.calls ?? []) {
    const spare = call.takes.length - takes.length;
    if (spare < 0 || !fits(gives, call.gives)) continue;
    if (!takesAll(takes, call.takes)) continue;

    // Closest first: nothing left over, then exactly the types asked for.
    const left = call.takes.map((type) => type.toLowerCase());
    let exact = call.gives.toLowerCase() === gives.toLowerCase() ? 1 : 0;
    for (const asked of takes) {
      const at = left.indexOf(asked.toLowerCase());
      if (at === -1) continue;
      // An argument answers for one of the types asked for.
      left.splice(at, 1);
      exact += 1;
    }
    // An argument left over costs more than every type can earn, and the start
    // is high enough for no number of arguments to use it up.
    const cost = spare * (takes.length + 2);
    best = Math.max(best, 1_000_000 - cost + exact);
  }

  return best;
}

/**
 * Finds what a query asks for.
 *
 * Plain words match names, in any part and through a slip or two, then
 * packages, then summaries. `fn:` and the like keep one kind. An arrow asks
 * by type instead: `string -> number` is what takes a string and gives a
 * number.
 * @param {Entry[]} entries Everything there is, in the order of the sidebar.
 * @param {string} query What was typed.
 * @returns {Entry[]} The matches, best first.
 */
export function search(entries, query) {
  let text = query.trim();
  let kinds = null;

  const filter = text.match(/^([a-z]+):\s*/i);
  if (filter !== null) {
    kinds = FILTERS.get(filter[1].toLowerCase()) ?? null;
    if (kinds !== null) text = text.slice(filter[0].length);
  }

  const pool =
    kinds === null
      ? entries
      : entries.filter(({ kind }) => kinds.includes(kind));
  if (text === '') return kinds === null ? [] : pool;

  const arrow = arrowIn(text);
  const words = text.toLowerCase().split(/\s+/);
  // Empty parentheses ask for no arguments, not for one of any type.
  const takes = splitTypes(text.slice(0, Math.max(arrow, 0)).trim())
    .map((type) => type.trim())
    .filter((type) => !/^(?:\(\s*\))?$/.test(type));
  const gives = text.slice(arrow + 2).trim();
  if (arrow !== -1 && takes.length === 0 && gives === '') return [];

  /** How well an entry answers the query, or 0 when it does not. */
  const score = (entry) => {
    if (arrow !== -1) return scoreCall(takes, gives, entry);

    let total = 0;
    for (const word of words) {
      const points = scoreWord(word, entry);
      if (points === 0) return 0;
      total += points;
    }
    return total;
  };

  return pool
    .map((entry, index) => ({ entry, index, points: score(entry) }))
    .filter(({ points }) => points > 0)
    .sort((a, b) => b.points - a.points || a.index - b.index)
    .map(({ entry }) => entry);
}
