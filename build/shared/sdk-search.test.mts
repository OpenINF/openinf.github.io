/**
 * @file Tests for ranking the SDK's symbols against a query.
 * @author The OpenINF Authors & Friends
 * @license MIT OR Apache-2.0 OR BlueOak-1.0.0
 * @module {type ES6Module} build/shared/sdk-search.test
 */

// Misspelled on purpose, to be found all the same.
// cspell:ignore stirng uvwxyz

import { deepStrictEqual, ok, strictEqual } from 'node:assert/strict';
import { describe, test } from 'node:test';
// @ts-expect-error: a script the browser is sent, which has no declarations.
import { distance, search } from '../../_assets/js/sdk-search.mjs';

/** An entry of the index, with only what a test is about spelled out. */
const entry = (name: string, more = {}) => ({
  name,
  kind: 'Function',
  package: '@openinf/util',
  url: `/${name}/`,
  summary: '',
  ...more,
});

const entries = [
  entry('@openinf/util-date', {
    kind: 'Package',
    package: '@openinf/util-date',
  }),
  entry('isStringObject()'),
  entry('isString()', {
    summary: 'Detects a primitive.',
    calls: [{ takes: ['unknown'], gives: 'value is string' }],
  }),
  entry('getPropertyDescriptor()', {
    calls: [
      { takes: ['object', 'PropertyKey'], gives: 'Descriptor | undefined' },
    ],
  }),
  entry('validateString()', {
    calls: [{ takes: ['unknown', 'string'], gives: 'asserts value is string' }],
  }),
  entry('redden()', { calls: [{ takes: ['string'], gives: 'string' }] }),
  entry('kindName()', {
    calls: [{ takes: ['unknown'], gives: "name is 'String' | 'Date'" }],
  }),
  entry('pad()', {
    calls: [{ takes: ['string | number', 'bigint'], gives: 'bigint[]' }],
  }),
  entry('widen()', {
    calls: [
      { takes: ['bigint | symbol', 'bigint'], gives: '(Date | RegExp)[]' },
    ],
  }),
  entry('tally()', {
    calls: [{ takes: ['Record<symbol, unknown>'], gives: 'Map' }],
  }),
  entry('stack()', {
    calls: [{ takes: ['Record<symbol, unknown>[]'], gives: 'Heap' }],
  }),
  entry('wide()', {
    calls: [
      { takes: Array.from({ length: 12 }, () => 'object'), gives: 'url' },
    ],
  }),
  entry('quoted()', {
    calls: [{ takes: ["Record<'a>b', regexp>"], gives: 'url' }],
  }),
  entry('parts()', {
    calls: [
      { takes: ['[Set<date>, url][]', '{ a: url }'], gives: 'Pick[date]' },
    ],
  }),
  entry('each()', {
    calls: [{ takes: ['(() => symbol)[]'], gives: 'WeakSet | Set' }],
  }),
  entry('spot()', {
    calls: [{ takes: [], gives: 'readonly [locale, error]' }],
  }),
  entry('late()', {
    calls: [{ takes: ['() => [locale, error]'], gives: 'WeakSet' }],
  }),
  entry('modes()', {
    calls: [{ takes: [], gives: String.raw`"a => b" | "it\'s"` }],
  }),
  entry('hook()', {
    calls: [{ takes: ['(of: Set<date>) => url'], gives: 'blob' }],
  }),
  entry('pair()', {
    calls: [{ takes: ['[() => symbol, date]'], gives: 'null' }],
  }),
  entry('pad()', {
    calls: [{ takes: ['string', 'number'], gives: 'Date' }],
  }),
  entry('call()', {
    calls: [{ takes: ['() => symbol'], gives: 'number' }],
  }),
  entry('clock()', { calls: [{ takes: [], gives: 'Map' }] }),
  entry('StringLike', { kind: 'Type' }),
  entry('Named.name', { kind: 'Property' }),
];

const names = (query: string) =>
  search(entries, query).map(({ name }: { name: string }) => name);

describe('search by name', () => {
  test('puts the exact name first, and its longer neighbors after', () => {
    deepStrictEqual(names('isString').slice(0, 2), [
      'isString()',
      'isStringObject()',
    ]);
  });

  test('finds a name by the first letters of its words', () => {
    deepStrictEqual(names('gpd'), ['getPropertyDescriptor()']);
    const member = entry('Named.getPropertyDescriptor');
    deepStrictEqual(search([member], 'gpd'), [member]);
  });

  test('forgives a slip', () => {
    strictEqual(names('isStirng')[0], 'isString()');
  });

  test('finds a member by its own name', () => {
    strictEqual(names('name')[0], 'Named.name');
  });

  test('needs every word to fit somewhere', () => {
    deepStrictEqual(names('string primitive'), ['isString()']);
    deepStrictEqual(names('string nowhere'), []);
  });

  test('keeps one kind when asked to', () => {
    deepStrictEqual(names('type:string'), ['StringLike']);
    deepStrictEqual(names('pkg:'), ['@openinf/util-date']);
  });

  test('takes what was typed as text and not as a pattern', () => {
    for (const query of ['(', '[a-', '\\', '*', '()', ':', '']) {
      deepStrictEqual(names(query), [], query);
    }
  });
});

describe('search by signature', () => {
  test('puts the closest call first', () => {
    deepStrictEqual(names('string -> string'), ['redden()']);
    deepStrictEqual(names('string => string'), ['redden()']);
  });

  test('puts exactly what was asked for before what also takes it', () => {
    const call = (name: string, takes: string[]) =>
      entry(name, { calls: [{ takes, gives: 'a' }] });
    const found = (query: string, ...from: object[]) =>
      search(from, query).map(({ name }: { name: string }) => name);
    deepStrictEqual(
      found('a -> a', call('wide()', ['a | b']), call('exact()', ['a'])),
      ['exact()', 'wide()']
    );
    deepStrictEqual(
      found(
        'a, a -> a',
        call('wide()', ['a', 'a | b']),
        call('exact()', ['a', 'a'])
      ),
      ['exact()', 'wide()']
    );
  });

  test('puts no argument left over before exactly the types', () => {
    const calls = [
      [{ takes: ['a', 'b', 'x'], gives: 'r' }],
      [{ takes: ['a | x', 'b | x'], gives: 'r | x' }],
    ];
    const from = [
      entry('spare()', { calls: calls[0] }),
      entry('wide()', { calls: calls[1] }),
    ];
    strictEqual(search(from, 'a, b -> r')[0].name, 'wide()');
  });

  test('ignores the order of the arguments', () => {
    deepStrictEqual(names('PropertyKey, object ->'), [
      'getPropertyDescriptor()',
    ]);
  });

  test('tries an argument that fits two places in both', () => {
    deepStrictEqual(names('bigint, symbol ->'), ['widen()']);
    deepStrictEqual(names('symbol, bigint ->'), ['widen()']);
  });

  test('tells an array from what is in it', () => {
    deepStrictEqual(names('-> bigint'), []);
    deepStrictEqual(names('-> bigint[]'), ['pad()']);
    deepStrictEqual(names('-> RegExp[]'), ['widen()']);
    deepStrictEqual(names('-> RegExp'), []);
  });

  test('keeps a type with a comma in it whole', () => {
    deepStrictEqual(names('Record<symbol, unknown> ->'), ['tally()']);
  });

  test('tells its own arrow from one in a type', () => {
    deepStrictEqual(names('() => symbol -> number'), ['call()']);
    deepStrictEqual(names('(() => symbol) => number'), ['call()']);
    deepStrictEqual(names('[() => symbol, date] -> null'), ['pair()']);
    deepStrictEqual(names('[(() => symbol), date] -> null'), ['pair()']);
    deepStrictEqual(names('[(() => symbol), (() => date)] -> null'), []);
  });

  test('tells a function from what it returns', () => {
    deepStrictEqual(names('string -> string'), ['redden()']);
    deepStrictEqual(names('(() => string) -> string'), []);
    deepStrictEqual(names('(() => symbol)[] -> number'), []);
    deepStrictEqual(names('(() => symbol)[] -> set'), ['each()']);
    deepStrictEqual(names('symbol[] -> set'), []);
    deepStrictEqual(names('symbol -> set'), []);
    deepStrictEqual(names('symbol -> number'), []);
    deepStrictEqual(names('Set<date> -> blob'), []);
    deepStrictEqual(names('((of: Set<date>) => url) -> blob'), ['hook()']);
    deepStrictEqual(names('((() => symbol)[])[] -> set'), []);
    deepStrictEqual(names('((() => symbol))[] -> set'), ['each()']);
    deepStrictEqual(names('(() => () => symbol)[] -> set'), []);
    deepStrictEqual(names('((of: url) => Set<date>) -> blob'), []);
    deepStrictEqual(names('((of : Set<date>) => url) -> blob'), ['hook()']);
  });

  test('tells a function that returns a function from one that does not', () => {
    const calls = [{ takes: ['(a: x) => (b: y) => z'], gives: 'r' }];
    const from = [entry('curry()', { calls })];
    const count = (query: string) => search(from, query).length;
    strictEqual(count('((a: x) => (b: y) => z) -> r'), 1);
    strictEqual(count('((a: x) => ((b: y) => z)) -> r'), 1);
    strictEqual(count('((a: x, b: y) => z) -> r'), 0);
    strictEqual(count('((a: x) => z) -> r'), 0);
  });

  test('takes either result of a conditional type', () => {
    const calls = [{ takes: ['a'], gives: 'a extends b ? c : d' }];
    const from = [entry('pick()', { calls })];
    for (const query of ['a -> c', 'a -> d', 'a -> a extends b ? c: d']) {
      strictEqual(search(from, query).length, 1, query);
    }
    strictEqual(search(from, 'a -> x').length, 0);

    const gives = 'a extends b ? c extends d ? e : f : g';
    const nested = [entry('dig()', { calls: [{ takes: ['a'], gives }] })];
    for (const query of ['a -> e', 'a -> f', 'a -> g', `a -> ${gives}`]) {
      strictEqual(search(nested, query).length, 1, query);
    }
  });

  test('keeps a function to its own part of a conditional type', () => {
    const finds = (gives: string, query: string) =>
      search([entry('pick()', { calls: [{ takes: [], gives }] })], query)
        .length === 1;
    for (const gives of [
      'a extends b ? () => c : d',
      'a extends b ? (() => c) : d',
      'a extends b ? d : () => c',
      'a extends () => c ? d : e',
      'a extends b ? x extends y ? () => c : e : d',
    ]) {
      ok(finds(gives, '-> d'), gives);
      ok(finds(gives, `-> ${gives}`), gives);
      ok(finds(gives, '-> (() => c) | d'), gives);
      ok(!finds(gives, '-> c'), gives);
      ok(!finds(gives, '-> (() => d)'), gives);
    }
    const whole = '(x: a) => a extends b ? c : d';
    ok(finds(whole, '-> ((x: a) => d)'));
    ok(!finds(whole, '-> d'));
    ok(finds('{ [key: string]: () => c }', '-> { [key: string]: () => c }'));
  });

  test('tells an array of a tuple or an object from what is in it', () => {
    deepStrictEqual(names('[() => symbol, date][] -> null'), []);
    deepStrictEqual(names('[Set<date>, url][] ->'), ['parts()']);
    deepStrictEqual(names('[Set<date>, url] ->'), []);
    deepStrictEqual(names('{ a: url }, [Set<date>, url][] ->'), ['parts()']);
    deepStrictEqual(names('{ a : url } -> Pick[date]'), ['parts()']);
    deepStrictEqual(names('{ a ? : url } -> Pick[date]'), ['parts()']);
    deepStrictEqual(names('{ a: url }[] ->'), []);
    deepStrictEqual(names('-> Pick[date]'), ['parts()']);
    deepStrictEqual(names('-> Pick [date]'), ['parts()']);
    deepStrictEqual(names('readonly [Set<date>, url][] ->'), []);
    deepStrictEqual(names('-> readonly [locale, error]'), ['spot()']);
    deepStrictEqual(names('-> [locale, error]'), ['spot()']);
    deepStrictEqual(names('(() => [locale, error]) ->'), ['late()']);
    deepStrictEqual(names('[] -> string'), []);
    deepStrictEqual(names('-> bigint []'), ['pad()']);
    deepStrictEqual(names('-> bigint  []'), ['pad()']);
    deepStrictEqual(names('-> bigint[ ]'), ['pad()']);
    deepStrictEqual(names('[ ] -> string'), []);
  });

  test('finds a call however many arguments it takes', () => {
    deepStrictEqual(names('-> url'), ['quoted()', 'wide()']);
  });

  test('gives up on a call it cannot fill without trying every order', () => {
    const start = performance.now();
    deepStrictEqual(names(`${'object, '.repeat(11)}bigint -> url`), []);
    ok(performance.now() - start < 1000);
  });

  test('tells an array of a generic type from the type', () => {
    deepStrictEqual(names('Record<symbol, unknown> -> Map'), ['tally()']);
    deepStrictEqual(names('Record<symbol, unknown>[] -> Map'), []);
    deepStrictEqual(names('((Record<symbol, unknown>))[] -> Map'), []);
    deepStrictEqual(names('((Record<symbol, unknown>))[] ->'), ['stack()']);
    deepStrictEqual(names('Record<symbol, unknown>[] -> Heap'), ['stack()']);
    deepStrictEqual(names('-> ((Date | RegExp))[]'), ['widen()']);
  });

  test('takes a bracket in a literal for text', () => {
    deepStrictEqual(names("Record<'a>b', regexp> -> url"), ['quoted()']);
  });

  test('takes a list of arguments in parentheses', () => {
    deepStrictEqual(names('(number, string) -> date'), ['pad()']);
    deepStrictEqual(names('((number, string) ) -> date'), ['pad()']);
  });

  test('takes empty parentheses for no arguments', () => {
    deepStrictEqual(names('() -> Map'), ['clock()', 'tally()']);
  });

  test('knows what a guard and an assertion return', () => {
    deepStrictEqual(names('unknown -> boolean'), ['isString()', 'kindName()']);
    deepStrictEqual(names('-> void'), ['validateString()']);
    deepStrictEqual(names('-> value is string'), ['isString()']);
    deepStrictEqual(names('-> value  is  string'), ['isString()']);
    deepStrictEqual(names('-> asserts value is string'), ['validateString()']);
    strictEqual(names('unknown -> string').includes('isString()'), false);
  });

  test('does not take a literal for the type it spells', () => {
    strictEqual(names('unknown -> string').includes('kindName()'), false);
    deepStrictEqual(names("-> 'string'"), []);
    deepStrictEqual(names('-> "a => b"'), ['modes()']);
    deepStrictEqual(names('-> "A => B"'), []);
    deepStrictEqual(names("-> 'a => b' | 'it\\'s'"), ['modes()']);
    deepStrictEqual(names("-> 'a => c'"), []);
  });

  test('waits for something to go on', () => {
    deepStrictEqual(names('->'), []);
  });
});

test('distance counts a swap as one edit and gives up past the limit', () => {
  strictEqual(distance('stirng', 'string', 2), 1);
  strictEqual(distance('abc', 'abc', 1), 0);
  strictEqual(distance('abcdef', 'uvwxyz', 2), 3);
});
