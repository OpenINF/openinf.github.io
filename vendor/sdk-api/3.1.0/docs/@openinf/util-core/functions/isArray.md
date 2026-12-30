[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-core](../README.md) / isArray

# Function: isArray()

```ts
function isArray(value: unknown): value is unknown[];
```

Defined in: [packages/util-core/src/guards/is-array.ts:24](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-core/src/guards/is-array.ts#L24)

Alias for [`Array.isArray()`](https://mdn.io/Array/isArray).
Detects whether `value` is classified as an
[`Array`](https://mdn.io/Global_Objects/Array).
The elements remain unknown; this checks the container, not its contents.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is unknown[]`

`true` if `value` is an `Array`; else, `false`.

## Since

3.0.0

## Example

```ts
import { isArray } from '@openinf/util-core';

isArray([]); // ↪ true

isArray(new Array()); // ↪ true

isArray({}); // ↪ false
```
