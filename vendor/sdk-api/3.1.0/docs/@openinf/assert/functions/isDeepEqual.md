[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/assert](../README.md) / isDeepEqual

# Function: isDeepEqual()

```ts
function isDeepEqual(a: unknown, b: unknown): boolean;
```

Defined in: [packages/assert/src/guards/is-deep-equal.ts:543](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/assert/src/guards/is-deep-equal.ts#L543)

Tests if two values are deeply, structurally equal: primitives are compared
with
[`SameValueZero`](https://mdn.io/Equality_comparisons_and_sameness#same-value-zero_equality),
and arrays/plain objects are compared recursively, own-property by
own-property. Inherited and non-enumerable members are not compared.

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
| `a` | `unknown` | One value. |
| `b` | `unknown` | The other. |

## Returns

`boolean`

`true` if they are deeply equal; else, `false`.

## Since

3.0.0

## Example

```ts
import { isDeepEqual } from '@openinf/assert';

isDeepEqual({ a: [1, 2] }, { a: [1, 2] }); // ↪ true

isDeepEqual({ a: [1, 2] }, { a: [1, 3] }); // ↪ false

isDeepEqual(new Set([{ id: 1 }]), new Set([{ id: 1 }])); // ↪ true
```
