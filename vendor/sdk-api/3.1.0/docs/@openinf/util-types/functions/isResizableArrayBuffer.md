[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / isResizableArrayBuffer

# Function: isResizableArrayBuffer()

```ts
function isResizableArrayBuffer(value: unknown): boolean;
```

Defined in: [packages/util-types/src/guards/is-resizable-array-buffer.ts:33](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-types/src/guards/is-resizable-array-buffer.ts#L33)

Detects whether `value` is an
[`ArrayBuffer`](https://mdn.io/Global_Objects/ArrayBuffer) that can be
resized, which is one constructed with a `maxByteLength`, section 25.1 of
the specification.

The check reads the captured `resizable` getter, which needs the internal
slot only an `ArrayBuffer` has, so a `SharedArrayBuffer` says `false` even
when it is growable; `isGrowableSharedArrayBuffer` is that question. In a
runtime without the getter, nothing passes.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`boolean`

`true` if `value` is a resizable `ArrayBuffer`; else, `false`.

## Since

3.0.0

## Example

```ts
import { isResizableArrayBuffer } from '@openinf/util-types';

isResizableArrayBuffer(new ArrayBuffer(8, { maxByteLength: 16 })); // ↪ true

isResizableArrayBuffer(new ArrayBuffer(8)); // ↪ false
```
