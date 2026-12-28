[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-array](../README.md) / merge

# Function: merge()

```ts
function merge(first: unknown[], second: unknown[]): unknown[];
```

Defined in: [packages/util-array/src/helpers/merge.ts:23](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-array/src/helpers/merge.ts#L23)

Appends the elements of `second` to `first`, in place.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `first` | `unknown`[] | The array to append to. |
| `second` | `unknown`[] | The array whose elements are appended. |

## Returns

`unknown`[]

`first`.

## Since

3.0.0

## Example

```ts
import { merge } from '@openinf/util-array';

const first = [1, 2];
merge(first, [3, 4]);

first; // ↪ [1, 2, 3, 4]
```
