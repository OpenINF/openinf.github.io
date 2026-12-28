[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-array](../README.md) / arrayOf

# Function: arrayOf()

```ts
function arrayOf<T>(count: number, f: (index: number) => T): T[];
```

Defined in: [packages/util-array/src/helpers/array-of.ts:22](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-array/src/helpers/array-of.ts#L22)

Creates an array of `count` elements, each the result of calling `f` with
its index.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> `T` |

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `count` | `number` | The length of the array. A fractional count is truncated, and a negative or `NaN` count gives an empty array, as with `Array.from`. |
| `f` | <code class="sdk-type">(index: number) => T</code> | Called with each index to produce the element there. |

## Returns

`T`[]

The new array.

## Since

3.0.0

## Example

```ts
import { arrayOf } from '@openinf/util-array';

arrayOf(4, (i) => i * i); // ↪ [0, 1, 4, 9]
```
