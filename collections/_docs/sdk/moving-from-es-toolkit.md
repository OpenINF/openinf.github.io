---
title: Moving from es-toolkit
key_point:
  Which SDK export takes the place of an es-toolkit check, and what changes.
description: >-
  Which OpenINF SDK export takes the place of each es-toolkit predicate and
  object helper, and where the two answer differently.
---

The SDK is a deep set of checks, for when what a value _is_ matters: when it may
come from another realm, from a subclass, or from someone who would like it to
pass. You can move one import at a time, and most checks keep their name.

## What you gain

The SDK asks the object itself what it is, by its internal slots, wherever the
language allows it. es-toolkit 1.54 uses `instanceof` for a `Map`, which accepts
an imposter and refuses a real one from an iframe or `node:vm`:

```ts
import { runInNewContext } from 'node:vm';

import { isMap } from '@openinf/util-types';

const imposter = Object.create(Map.prototype);
const foreign = runInNewContext('new Map()');

imposter instanceof Map; // ↪ true
isMap(imposter); // ↪ false

foreign instanceof Map; // ↪ false
isMap(foreign); // ↪ true
```

Every guard also comes with a sentence for its error message, combines with the
others, and
[works as a schema](https://open.inf.is/docs/sdk/guides/checking-data/).

## What to use

This page names the differences that a program is likely to meet, not every one.
The page of each export in the [API reference](https://open.inf.is/docs/sdk/)
says exactly what it does.

These have the same name and agree on ordinary values: `isArrayBuffer`,
`isBlob`, `isBoolean`, `isBuffer`, `isDate`, `isError`, `isFile`, `isFunction`,
`isJSONValue`, `isLength`, `isMap`, `isNull`, `isNumber`, `isPlainObject`,
`isPrimitive`, `isPromise`, `isRegExp`, `isSet`, `isString`, `isSymbol`,
`isTypedArray`, `isUndefined`, `isWeakMap` and `isWeakSet`. Three of them have
more to know about:

- `isError`: accepts an error from another realm, and an object whose
  `Symbol.toStringTag` says `'Error'`.
- `isPlainObject`: accepts an object that has a `Symbol.toStringTag`, `Math`
  included, and refuses one whose prototype is `Object.create(null)`.
- `isJSONValue`: goes by `isPlainObject` for what an object is, and is strict
  about what JSON would lose or change. It refuses an array with a hole or with
  enumerable properties besides its elements, and anything with an enumerable
  symbol key or getter of its own.

These have another name, or another answer for some values:

- `isNil` is `isNullish`.
- `isNotNil` is `isNonNullish`.
- `isJSON` is `isJSONString`.
- `isIterable`: refuses a string, which is iterable but not an object.
- `isEmptyObject`: accepts any object that has no enumerable properties with a
  string key, own or inherited, so an empty array too, and a function or a `Map`
  to which none were added.
- `isBrowser()` is `isBrowser`: a constant, not a function.
- `isNode()` is `isNode`: a constant, not a function.
- `isEqual` is `isDeepEqual`: a hole differs from `undefined`, and `Object(1)`
  from `1`. Inherited properties count, and so do properties added to an array,
  an error, a `Date` or a `Map`, and the `cause` of an error. Two maps with
  equal objects as keys are equal. A `Symbol.toStringTag` counts only if it is
  enumerable.
- `merge` is `deepMerge`: an array replaces an array, and `undefined` replaces a
  value. The result shares the objects it takes from the second argument.
  Objects merge down to a depth of 10, or the one given as the third argument,
  and below it the second argument's replaces the first's. A merge that comes
  back to a source object it is still inside throws, and can leave the first
  argument partly merged.
- `omit`: also leaves out symbol keys, `__proto__`, `constructor` and
  `prototype`, and throws for `null` and `undefined`.
- `clone`: always makes a plain object, without those keys. Use `slice` for an
  array.
- `invariant` is `assert`: throws an `AssertionError`, also when given an error
  of your own.

For an empty object that is also a plain one, combine two checks. The result
answers `true` or `false`, and does not narrow the type:

```ts
import { and } from '@openinf/util-core';
import { isEmptyObject, isPlainObject } from '@openinf/util-object';

const isEmptyPlainObject = and(isPlainObject, isEmptyObject);

isEmptyPlainObject({}); // ↪ true
isEmptyPlainObject(new Map()); // ↪ false
```
