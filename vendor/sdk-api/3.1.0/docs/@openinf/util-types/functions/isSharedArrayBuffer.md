[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / isSharedArrayBuffer

# Function: isSharedArrayBuffer()

```ts
function isSharedArrayBuffer(value: unknown): value is SharedArrayBuffer;
```

Defined in: [packages/util-types/src/guards/is-shared-array-buffer.ts:31](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-types/src/guards/is-shared-array-buffer.ts#L31)

Detects whether `value` is classified as a
[`SharedArrayBuffer`](https://mdn.io/Global_Objects/SharedArrayBuffer).

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is SharedArrayBuffer`

`true` if `value` is a `SharedArrayBuffer`; else, `false`.

## Since

2.0.0

## Example

```ts
import { isSharedArrayBuffer } from '@openinf/util-types';

isSharedArrayBuffer(new SharedArrayBuffer(16)); // ↪ true

isSharedArrayBuffer(new ArrayBuffer(16)); // ↪ false

isSharedArrayBuffer([]); // ↪ false
```
