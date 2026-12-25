---
title: Moving from Lodash
key_point:
  Which SDK export takes the place of a Lodash function, and what changes.
description: >-
  Which OpenINF SDK export takes the place of each Lodash check and object
  helper, and where the two answer differently.
---

The SDK covers the part of Lodash that asks what a value is, compares values,
and copies or merges objects. You can move one import at a time. Functions for
other work, such as `debounce`, are not part of it.

## What you gain

The types come with the packages, and a check narrows its argument, so the code
after it needs no cast. The bundle gets smaller too. These are the sizes of one
import by itself, minified and compressed, from `lodash-es` 4.18 and from the
SDK:

| Lodash    | Its size | SDK           | Its size |
| --------- | -------: | ------------- | -------: |
| `omit`    |   7.0 KB | `omit`        |   0.2 KB |
| `isEqual` |   5.0 KB | `isDeepEqual` |   2.2 KB |
| `merge`   |   4.9 KB | `deepMerge`   |   2.3 KB |
| `isMap`   |   1.6 KB | `isMap`       |   0.4 KB |
| `isDate`  |   0.9 KB | `isDate`      |   0.4 KB |

## Checks

This page names the differences that a program is likely to meet, not every one.
The page of each export in the [API reference](https://open.inf.is/docs/sdk/)
says exactly what it does.

These have the same name and gave the same answer for each of the 230 values we
tried: `isArray`, `isArrayBuffer`, `isBuffer`, `isDate`, `isError`, `isInteger`,
`isLength`, `isMap`, `isNull`, `isRegExp`, `isSafeInteger`, `isSet`,
`isTypedArray` and `isUndefined`.

These have another name, or another answer for some values:

- `isWeakMap` and `isWeakSet`: an object that only claims to be one, by its
  `Symbol.toStringTag`, is refused. The same goes for `isString`, `isNumber`,
  `isBoolean`, `isSymbol`, `isNaN`, `isFunction` and `isArguments`.
- `isString`: `new String('a')` is refused; `isStringObject` finds it.
- `isNumber`: `new Number(1)` is refused; `isNumberObject` finds it.
- `isBoolean`: `new Boolean(true)` is refused; `isBooleanObject` finds it.
- `isSymbol`: a symbol object is refused; `isSymbolObject` finds it.
- `isNaN`: `new Number(NaN)` is refused.
- `isFunction`: an async generator function is accepted, and so is a function
  with a `Symbol.toStringTag`.
- `isArrayLike`: both of those are refused.
- `isPlainObject`: an object with a `Symbol.toStringTag` is accepted, `Math`
  included.
- `isObject`: a function is refused; `isFunction` finds it.
- `isObjectLike`: a function is accepted.
- `isNil` is `isNullish`.
- `isFinite` is `isFiniteNumber`.
- `isArguments` is `isArgumentsObject`.
- `isMatch`: a different function, which tests a string against a regular
  expression. To check part of an object, use `hasInterface`, with a guard for
  each property. `isOneOf(1)` is the guard for a property that has to be `1`.

## Objects and arrays

- `isEqual` is `isDeepEqual`: a hole differs from `undefined`, and `Object(1)`
  from `1`. Inherited properties count, and so do properties added to an array,
  an error, a `Date` or a `Map`, the `cause` of an error, and the order of an
  array inside a `Map` or a `Set`. A `Symbol.toStringTag` counts only if it is
  enumerable.
- `merge` is `deepMerge`: takes one source, and a depth after it, so call it
  once for each source. An array replaces an array, and `undefined` replaces a
  value. Inherited properties are left out, and the second argument has to be an
  object.
- `omit`: takes an array of keys, as in `omit(user, ['password'])`, and no paths
  such as `'a.b'`. It also leaves out symbol keys, inherited properties,
  `__proto__`, `constructor` and `prototype`, and throws for `null` and
  `undefined`.
- `clone`: always makes a plain object, without those keys. Use `slice` for an
  array.
- `cloneDeep` is `structuredClone`: built into JavaScript; it drops prototypes
  and symbol keys, sets the `lastIndex` of a regular expression to `0`, and
  throws for a value that it cannot copy, such as a function, a symbol or a
  `WeakMap`.
- `has` is `hasOwn`: takes a key, not a path, and narrows the object. A hole in
  an array is not there, and `null` and `undefined` throw.
- `hasIn` is `has`: takes a key, not a path, and throws for a primitive.
- `castArray` is `toArray`: `toArray()` is `[undefined]`, not `[]`.

`deepMerge` writes into its first argument, as `merge` does. An object that the
first argument lacks is shared with it, not copied, so starting from `{}` does
not protect the defaults. Objects merge down to a depth of 10, or the one given
as the third argument, and below it the source's object replaces the other. A
merge that comes back to a source object it is still inside throws, and can
leave the first argument partly merged. To leave both objects as they are, start
from a copy, if `structuredClone` can copy the defaults. Copy the settings too
if you go on to change the result, which shares their array here:

```ts
import { deepMerge } from '@openinf/util-object';

const defaults = { server: { port: 80, hosts: ['a', 'b'] } };
const settings = { server: { hosts: ['c'] } };

const merged = deepMerge(structuredClone(defaults), settings);

merged.server; // ↪ { port: 80, hosts: ['c'] }
defaults.server; // ↪ { port: 80, hosts: ['a', 'b'] }
```

In the objects that it merges, `deepMerge` skips the keys `__proto__`,
`constructor` and `prototype`, which is how settings that arrive as JSON could
otherwise reach a prototype. A property of the first argument that itself holds
a prototype is merged into like any other, so do not keep one there. An object
that is shared keeps all of its keys, so check what comes from outside before
you use it.
