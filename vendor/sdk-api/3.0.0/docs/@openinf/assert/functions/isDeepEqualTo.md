[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/assert](../README.md) / isDeepEqualTo

# Function: isDeepEqualTo()

```ts
function isDeepEqualTo(expected: unknown): Validator;
```

Defined in: [packages/assert/src/guards/is-deep-equal-to.ts:47](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/assert/src/guards/is-deep-equal-to.ts#L47)

Creates a validator that tests if a value is deeply, structurally equal to
`expected`, as [isDeepEqual](isDeepEqual.md) tells: primitives are compared with
[`SameValueZero`](https://mdn.io/Equality_comparisons_and_sameness#same-value-zero_equality),
and arrays/plain objects are compared recursively, own-property by
own-property. Inherited and non-enumerable members are not compared, so a
match does not establish the expected value's complete type.

Built-in objects are compared by what they hold: a `Date` by its time, a
`RegExp` by its source and flags, an `Error` by its name, message and cause,
a boxed primitive by its value, a buffer or a view of one by its contents,
and a `Map` or a `Set` by its entries, in any order. A
[`Temporal`](https://mdn.io/Global_Objects/Temporal) object, a polyfill's
included, is compared by its type and its ISO string, so an hour does not
equal sixty minutes. Two instances of a class are equal when their properties
are, which leaves out private fields. A function equals only itself, and so
does an object that keeps its contents out of reach, such as a `Promise`, a
`WeakMap` or a `URL`.

What is compared is contents, not identity, so an object that holds one
array twice equals an object that holds two copies of it.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `expected` | `unknown` | The value to compare against. |

## Returns

[`Validator`](../../util/type-aliases/Validator.md)

The validator.

## Since

3.0.0

## Example

```ts
import { isDeepEqualTo } from '@openinf/assert';

const isDeepEqualToFoo = isDeepEqualTo({ a: [1, 2] });

isDeepEqualToFoo({ a: [1, 2] }); // ↪ true

isDeepEqualToFoo({ a: [1, 3] }); // ↪ false

isDeepEqualTo(new Map([['a', new Date(0)]]))(new Map([['a', new Date(0)]])); // ↪ true
```
