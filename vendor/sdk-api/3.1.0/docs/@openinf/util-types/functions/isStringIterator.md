[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / isStringIterator

# Function: isStringIterator()

```ts
function isStringIterator(value: unknown): boolean;
```

Defined in: [packages/util-types/src/guards/is-string-iterator.ts:35](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-types/src/guards/is-string-iterator.ts#L35)

Detects whether `value` is classified as a
[`String Iterator`](https://mdn.io/Global_Objects/String/@@iterator), what iterating a string produces, section 22.1.5 of the specification.

Like the Map and Set iterator guards, this is a tag-and-shape heuristic
rather than an internal-brand guarantee: the language exposes no probe for
these, and the only non-mutating alternative would be to call `next`, which
advances the iterator. It avoids calling ordinary getters, but a carefully
constructed object or proxy can produce a false positive. Do not use it as a
security boundary.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`boolean`

`true` if `value` is a `String Iterator`; else, `false`.

## Since

3.0.0

## Example

```ts
import { isStringIterator } from '@openinf/util-types';

isStringIterator("ab"[Symbol.iterator]()); // ↪ true

isStringIterator([1, 2]); // ↪ false
```
