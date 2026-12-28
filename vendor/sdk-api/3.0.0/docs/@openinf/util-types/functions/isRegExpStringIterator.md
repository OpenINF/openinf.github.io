[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / isRegExpStringIterator

# Function: isRegExpStringIterator()

```ts
function isRegExpStringIterator(value: unknown): boolean;
```

Defined in: [packages/util-types/src/guards/is-reg-exp-string-iterator.ts:38](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-types/src/guards/is-reg-exp-string-iterator.ts#L38)

Detects whether `value` is classified as a
[`RegExp String Iterator`](https://mdn.io/Global_Objects/String/matchAll), what `String.prototype.matchAll` returns, section 22.2.9 of the specification.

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

`true` if `value` is a `RegExp String Iterator`; else, `false`.

## Since

3.0.0

## Example

```ts
import { isRegExpStringIterator } from '@openinf/util-types';

isRegExpStringIterator("aa".matchAll(/a/g)); // ↪ true

isRegExpStringIterator([1, 2]); // ↪ false
```
