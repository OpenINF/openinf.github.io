[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-array](../README.md) / isNonEmptyArray

# Function: isNonEmptyArray()

```ts
function isNonEmptyArray(value: unknown): value is [unknown, ...unknown[]];
```

Defined in: [packages/util-array/src/guards/is-non-empty-array.ts:25](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-array/src/guards/is-non-empty-array.ts#L25)

Detects whether `value` is an array with at least one element, so that its
first can be read without checking again. A hole counts as an element, and
reads as `undefined`.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is [unknown, ...unknown[]]`

`true` if `value` is a non-empty array; else, `false`.

## Since

3.0.0

## Example

```ts
import { isNonEmptyArray } from '@openinf/util-array';

isNonEmptyArray([1]); // ↪ true

isNonEmptyArray([]); // ↪ false

isNonEmptyArray('a'); // ↪ false
```
