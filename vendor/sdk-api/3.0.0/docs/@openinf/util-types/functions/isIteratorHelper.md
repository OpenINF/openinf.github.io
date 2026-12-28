[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / isIteratorHelper

# Function: isIteratorHelper()

```ts
function isIteratorHelper(value: unknown): boolean;
```

Defined in: [packages/util-types/src/guards/is-iterator-helper.ts:35](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-types/src/guards/is-iterator-helper.ts#L35)

Detects whether `value` is classified as an
[`Iterator Helper`](https://mdn.io/Global_Objects/Iterator), what the iterator helper methods of ES2025 return, section 27.1.2 of the specification.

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

`true` if `value` is an `Iterator Helper`; else, `false`.

## Since

3.0.0

## Example

```ts
import { isIteratorHelper } from '@openinf/util-types';

isIteratorHelper([1, 2].values().map((n) => n)); // ↪ true

isIteratorHelper([1, 2]); // ↪ false
```
