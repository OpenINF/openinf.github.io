[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-array](../README.md) / merge

# Function: merge()

```ts
function merge(first: unknown[], second: readonly unknown[]): unknown[];
```

Defined in: [packages/util-array/src/helpers/merge.ts:23](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-array/src/helpers/merge.ts#L23)

Appends the elements of `second` to `first`, in place.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `first` | `unknown`[] | The array to append to. |
| `second` | readonly `unknown`[] | The array whose elements are appended. |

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
