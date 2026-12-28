---
title: Moving from @sindresorhus/is
key_point: Which SDK guard takes the place of an is method, and what changes.
description: >-
  Which OpenINF SDK guard takes the place of each @sindresorhus/is method, and
  where the two answer differently.
---

Most names carry over, and you can move one check at a time.

## What you gain

Your bundle gets smaller. One check from `@sindresorhus/is` 8.1 brings 3.9 KB
with it, whichever it is. `isString` from the SDK is 0.1 KB, and `isMap` 0.4 KB.

The answers are certain. `is.map` accepts any object whose `Symbol.toStringTag`
says `'Map'`. `isMap` asks the object itself, and refuses it.

A guard for the shape of an object also
[works as a schema](https://open.inf.is/docs/sdk/guides/checking-data/) in form,
router and API libraries.

## Names

Drop the dot and keep the name: `is.string` is `isString`, `is.emptyMap` is
`isEmptyMap`, and `is.uint8Array` is `isUint8Array`. Some names are capitalized
the way JavaScript does it: `isBigInt`, `isNaN`, `isHTMLElement` and
`isURLSearchParams`. The other exceptions are these:

- `is(value)` is `type(value)`, in lower case: `'string'`, `'null'`, `'array'`
  or `'date'`. It is `'number'` for `NaN`, and `'object'` for a `Map` and most
  other built-ins. `getObjectType(value)` tells those apart, as in `'Map'`, and
  is `undefined` for a primitive.
- `is.all([is.string, is.emptyString])` is `and(isString, isEmptyString)`.
- `is.any([is.string, is.number])` is `or(isString, isNumber)`.
- `is.optional(value, is.string)` is `optional(isString)(value)`.
- `is.tupleLike(value, [is.string])` is `isTupleOf(isString)(value)`.
- `is.oneOf(values)` is `isOneOf(...values)`, for primitive values. To look for
  an object, use `values.includes(value)`.
- `is.enumCase(value, Color)` is `isOneOf(...Object.values(Color))(value)`, for
  an enum of strings.
- `is.nullOrUndefined` is `isNullish`.
- `is.generator` is `isGeneratorObject`.
- `is.positiveNumber` is `isPositive`.
- `is.negativeNumber` is `isNegative`.
- `is.nonNegativeNumber` is `isNonNegative`.
- `is.whitespaceString` is `and(isBlankString, isNonEmptyString)`.
- `is.emptyStringOrWhitespace` is `isBlankString`.
- `is.nonEmptyStringAndNotWhitespace` is `isNonBlankString`.
- `is.validLength` is `isLength`.
- `is.urlInstance` is `isURL`.
- `is.urlString` is `isURLString`.
- `is.nativePromise` is `isPromise`.

For `is.observable`, `is.nodeStream`, `is.boundFunction`, `is.directInstanceOf`
and `is.inRange`, write a check of your own. It is a function with a sentence
attached, and works with `assertValue`, `and`, `or` and `not`:

```ts
import { assertValue } from '@openinf/assert';
import { isNumber, type Validator } from '@openinf/util-core';

const isPercentage: Validator = (value) =>
  isNumber(value) && value >= 0 && value <= 100;
isPercentage.expectation = 'be a number from 0 to 100';

try {
  assertValue(isPercentage, 120);
} catch (error) {
  (error as Error).message;
  // ↪ 'Expected value to be a number from 0 to 100 but received: 120'
}
```

It is a `Validator`, which answers `true` or `false` and leaves the type alone,
because a value that fails may still be a number. Where passing and being of a
type are the same thing, make it a `Guard` of that type, which narrows.

## Where the answer changes

These are the values to look for in your code. They are the differences that a
program is likely to meet, not every one. The page of each export in the
[API reference](https://open.inf.is/docs/sdk/) says exactly what it does.

- `is.date`, `is.regExp`, `is.set` and most others for built-ins go by an
  object's `Symbol.toStringTag`. They accept a plain object that says `'Date'`,
  and refuse a `Date` that says something else. The SDK's guards refuse the
  first and accept the second, except that `isError` accepts both.
- `is.generator` accepts an iterable object with the methods `next` and `throw`.
  `isGeneratorObject` also wants `return` and the tag of a generator.
  `is.asyncGenerator` and `isAsyncGenerator` differ the same way.
- `is.object` accepts a function, and `isObject` refuses it.
- `is.promise` accepts an object with the methods `then` and `catch`, and
  `isPromise` refuses it.
- `is.number` and `is.propertyKey` refuse `NaN`, and `isNumber` and
  `isPropertyKey` accept it.
- `is.iterable` accepts a string, and `isIterable` refuses it.
- `is.numericString` refuses `' 1 '`, and `isNumericString` accepts it.
- `is.arrayOf(is.string)` passes over a hole in an array, and
  `isArrayOf(isString)` checks it as `undefined`.
- `is.emptyObject` refuses an empty array, and a function or a `Map` without
  enumerable properties. `isEmptyObject` accepts them, because it only looks for
  enumerable properties with a string key. `isNonEmptyObject` accepts any object
  that has one. `is.nonEmptyObject` refuses an array, a function, a `Map` or a
  `Set` that has one, and accepts `{ a: 1 }`.
- `is.emptyObject` accepts an object that inherits an enumerable property with a
  string key, if it has none of its own. `isEmptyObject` counts the inherited
  one and refuses it, and so it does a `URL` or a `Blob`.
- `is.plainObject` refuses a plain object with a `Symbol.toStringTag` or an
  iterator, and `isPlainObject` accepts it.
- `is.plainObject` accepts an object whose prototype is `Object.create(null)`,
  and `isPlainObject` refuses it.
- `is.blob` refuses a `File`, and `isBlob` accepts it.
- `is.error` refuses a `DOMException`, or an object that inherits from
  `Error.prototype`, and `isError` accepts it.

`isNumber` follows `typeof`. Use `isFiniteNumber` where `NaN` is not welcome.

## Assertions

`assert.string(value)` is `assertValue(isString, value)`, and one function
serves every guard, your own included. It throws an `AssertionError` with the
code `ERR_ASSERTION`, where `is` throws a `TypeError`. For an argument of a
function, `validateString(value, 'name')` throws a `TypeError` worded and coded
the way Node.js does it.
