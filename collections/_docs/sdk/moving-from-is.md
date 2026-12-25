---
title: Moving from @sindresorhus/is
key_point: Which SDK guard takes the place of an is method, and what changes.
description: >-
  Which OpenINF SDK guard takes the place of each @sindresorhus/is method, and
  where the two answer differently.
---

Most names carry over, and you can move one check at a time.

## What you gain

- **A smaller bundle:** one check from `@sindresorhus/is` 8.1 brings 3.9 KB with
  it, whichever it is. `isString` from the SDK is 0.1 KB, and `isMap` 0.4 KB.
- **Certain answers:** `is.map` accepts any object whose `Symbol.toStringTag`
  says `'Map'`. `isMap` asks the object itself, and refuses it.
- **Guards as schemas:** a guard for the shape of an object
  [works as a schema](https://open.inf.is/docs/sdk/guides/checking-data/) in
  form, router and API libraries.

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

- **An object with a `Symbol.toStringTag`:** `is.date`, `is.regExp`, `is.set`
  and most others for built-ins go by the tag. They accept a plain object that
  says `'Date'`, and refuse a `Date` that says something else. The SDK's guards
  refuse the first and accept the second, except that `isError` accepts both.
- **An iterable object with the methods of a generator:** `is.generator` accepts
  it with `next` and `throw`. `isGeneratorObject` also wants `return` and the
  tag of a generator. `is.asyncGenerator` and `isAsyncGenerator` differ the same
  way.
- **A function:** `is.object` accepts it, and `isObject` refuses it.
- **An object with the methods `then` and `catch`:** `is.promise` accepts it,
  and `isPromise` refuses it.
- **`NaN`:** `is.number` and `is.propertyKey` refuse it, and `isNumber` and
  `isPropertyKey` accept it.
- **A string:** `is.iterable` accepts it, and `isIterable` refuses it.
- **`' 1 '`:** `is.numericString` refuses it, and `isNumericString` accepts it.
- **An array with a hole:** `is.arrayOf(is.string)` passes over the hole, and
  `isArrayOf(isString)` checks it as `undefined`.
- **An empty array, or a function or a `Map` without enumerable properties:**
  `is.emptyObject` refuses it, and `isEmptyObject` accepts it, because it only
  looks for enumerable properties with a string key. `isNonEmptyObject` accepts
  any object that has one. `is.nonEmptyObject` refuses an array, a function, a
  `Map` or a `Set` that has one, and accepts `{ a: 1 }`.
- **An object that inherits an enumerable property with a string key:**
  `is.emptyObject` accepts it if it has none of its own. `isEmptyObject` counts
  the inherited one and refuses it, and so it does a `URL` or a `Blob`.
- **A plain object with a `Symbol.toStringTag` or an iterator:**
  `is.plainObject` refuses it, and `isPlainObject` accepts it.
- **An object whose prototype is `Object.create(null)`:** `is.plainObject`
  accepts it, and `isPlainObject` refuses it.
- **A `File`:** `is.blob` refuses it, and `isBlob` accepts it.
- **A `DOMException`, or an object that inherits from `Error.prototype`:**
  `is.error` refuses it, and `isError` accepts it.

`isNumber` follows `typeof`. Use `isFiniteNumber` where `NaN` is not welcome.

## Assertions

`assert.string(value)` is `assertValue(isString, value)`, and one function
serves every guard, your own included. It throws an `AssertionError` with the
code `ERR_ASSERTION`, where `is` throws a `TypeError`. For an argument of a
function, `validateString(value, 'name')` throws a `TypeError` worded and coded
the way Node.js does it.
