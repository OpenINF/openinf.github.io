---
title: Replacing the Deprecated lodash.isequal
key_point: What to import when npm warns that lodash.isequal is deprecated.
description: >-
  npm says lodash.isequal is deprecated and points to a function that browsers
  do not have. How to move to isDeepEqual, which runs in browsers and Node.js.
---

Installing a project can print this:

```text
npm warn deprecated lodash.isequal@4.5.0: This package is deprecated.
Use require('node:util').isDeepStrictEqual instead.
```

`node:util` is part of Node.js, so that advice does not help code that runs in a
browser. `isDeepEqual` runs in both, and takes the same two arguments.

## Make the change

```bash
npm uninstall lodash.isequal @types/lodash.isequal
npm install @openinf/assert
```

```ts
import { isDeepEqual } from '@openinf/assert';

const saved = { name: 'Ada', roles: new Set(['admin']) };
const edited = { name: 'Ada', roles: new Set(['admin', 'owner']) };

isDeepEqual(saved, structuredClone(saved)); // ↪ true
isDeepEqual(saved, edited); // ↪ false
```

To keep the rest of a file as it is, import it under the old name:

```ts
import { isDeepEqual as isEqual } from '@openinf/assert';
```

## What you gain

- The deprecation warning goes away, unless another package you use still
  depends on `lodash.isequal`. `npm explain lodash.isequal` shows which one, and
  a newer version of that package may have dropped it.
- About half the size: 2.2 KB, against 4.1 KB, minified and compressed.
- Faster answers. In Chromium, comparing equal form states and lists of 200 rows
  took about half the time.
- `Temporal` dates and times that compare by value. `lodash.isequal` calls two
  copies of the same date different.
- The order of an array inside a map or a set counts, as it does everywhere
  else. `lodash.isequal` ignores it there, as
  [a report from 2021](https://github.com/lodash/lodash/issues/5101) shows, so
  it misses a list that was sorted again.
- Types that come with the package.

```ts
import { isDeepEqual } from '@openinf/assert';

isDeepEqual(
  { due: Temporal.PlainDate.from('2026-12-31') },
  { due: Temporal.PlainDate.from('2026-12-31') }
); // ↪ true

isDeepEqual(
  new Map([['queue', ['first', 'second']]]),
  new Map([['queue', ['second', 'first']]])
); // ↪ false
```

The first example needs `Temporal`, which Node.js has from version 26. In an
older runtime, load a polyfill such as `temporal-polyfill`. TypeScript finds the
types with `esnext.temporal` in `lib`.

## What stays the same

Maps, sets, dates, errors, regular expressions, typed arrays, instances of a
class and objects that contain themselves are compared by what they hold. `NaN`
equals `NaN`. Functions, promises, DOM elements and `URL` objects equal only
themselves, so compare two URLs by their `href`.

Files, `FormData` and `Headers` equal only themselves too, so a form notices
when someone picks another file. Check this in any replacement you consider:
`fast-deep-equal` 3.1.3 calls two different files equal, and both it and
`dequal` 2.0.3 call `FormData` or `Headers` with different entries equal.

## What to check

`isDeepEqual` looks more closely, so these count as different, where
`lodash.isequal` called them equal:

- Two arrays, dates, maps, errors or other built-in objects when a property was
  added to one of them, such as a `code` on an error.
- Two maps or sets with an array inside whose items are in another order, and
  two maps with a key and its value swapped, such as `new Map([['a', 'b']])` and
  `new Map([['b', 'a']])`.
- Two errors with a different `cause`, or a different list of `errors`.
- Two objects that `Object.create` made from separate prototypes.
- An empty slot in an array and `undefined`.
- `Object(1)` and `1`.

The other way around, a Node.js `Buffer` now equals a `Uint8Array` that holds
the same bytes.

`lodash.isequalwith`, which takes a function to customize the comparison, has no
counterpart here. For the rest of Lodash, see
[Moving from Lodash](https://open.inf.is/docs/sdk/guides/moving-from-lodash/).
