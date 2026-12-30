[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-array](../README.md) / isNonEmptyArray

# Function: isNonEmptyArray()

```ts
function isNonEmptyArray(value: unknown): value is [unknown, ...unknown[]];
```

Defined in: [packages/util-array/src/guards/is-non-empty-array.ts:23](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-array/src/guards/is-non-empty-array.ts#L23)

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
