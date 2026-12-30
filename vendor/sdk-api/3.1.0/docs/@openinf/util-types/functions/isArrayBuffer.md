[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / isArrayBuffer

# Function: isArrayBuffer()

```ts
function isArrayBuffer(value: unknown): value is ArrayBuffer;
```

Defined in: [packages/util-types/src/guards/is-array-buffer.ts:26](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-types/src/guards/is-array-buffer.ts#L26)

Detects whether `value` is classified as an
[`ArrayBuffer`](https://mdn.io/Global_Objects/ArrayBuffer).

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is ArrayBuffer`

`true` if `value` is an `ArrayBuffer`; else, `false`.

## Since

2.0.0

## Example

```ts
import { isArrayBuffer } from '@openinf/util-types';

isArrayBuffer(new ArrayBuffer(16)); // ↪ true

isArrayBuffer(new SharedArrayBuffer(16)); // ↪ false

isArrayBuffer([]); // ↪ false
```
