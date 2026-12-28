[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / getOwnValues

# Function: getOwnValues()

```ts
function getOwnValues<T>(sparseArray: readonly T[]): T[];
```

Defined in: [packages/util-object/src/helpers/get-own-values.ts:18](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-object/src/helpers/get-own-values.ts#L18)

Gets the values at the own, present indices of a (possibly sparse) array.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> `T` |

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `sparseArray` | readonly `T`[] | The array to query. |

## Returns

`T`[]

The values at the array's own indices.

## Since

3.0.0

## Example

```ts
import { getOwnValues } from '@openinf/util-object';

// oxlint-disable-next-line no-sparse-arrays -- a sparse array is the point
getOwnValues([1, , 3]); // ↪ [1, 3]
```
