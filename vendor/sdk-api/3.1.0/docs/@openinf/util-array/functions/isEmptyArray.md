[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-array](../README.md) / isEmptyArray

# Function: isEmptyArray()

```ts
function isEmptyArray(value: unknown): value is [];
```

Defined in: [packages/util-array/src/guards/is-empty-array.ts:21](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-array/src/guards/is-empty-array.ts#L21)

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
