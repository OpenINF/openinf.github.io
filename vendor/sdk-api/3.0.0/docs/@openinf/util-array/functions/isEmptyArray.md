[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-array](../README.md) / isEmptyArray

# Function: isEmptyArray()

```ts
function isEmptyArray(value: unknown): value is [];
```

Defined in: [packages/util-array/src/guards/is-empty-array.ts:23](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-array/src/guards/is-empty-array.ts#L23)

Detects whether `value` is an array with no elements.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is []`

`true` if `value` is an empty array; else, `false`.

## Since

3.0.0

## Example

```ts
import { isEmptyArray } from '@openinf/util-array';

isEmptyArray([]); // ↪ true

isEmptyArray([1]); // ↪ false

isEmptyArray(''); // ↪ false
```
