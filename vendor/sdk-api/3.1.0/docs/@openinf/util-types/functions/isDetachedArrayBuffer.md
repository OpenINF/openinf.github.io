[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / isDetachedArrayBuffer

# Function: isDetachedArrayBuffer()

```ts
function isDetachedArrayBuffer(value: unknown): boolean;
```

Defined in: [packages/util-types/src/guards/is-detached-array-buffer.ts:38](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-types/src/guards/is-detached-array-buffer.ts#L38)

Detects whether `value` is an
[`ArrayBuffer`](https://mdn.io/Global_Objects/ArrayBuffer) whose data has
been detached, which `transfer` and a transferring `structuredClone` do,
section 25.1 of the specification.

A detached buffer is still an `ArrayBuffer`, so `isArrayBuffer` says `true`
for one; this says whether its data is gone. The check reads the captured
`detached` getter, which needs the internal slot only an `ArrayBuffer` has,
so a `SharedArrayBuffer` and an object carrying the tag both say `false`.
In a runtime without the getter, nothing passes.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`boolean`

`true` if `value` is a detached `ArrayBuffer`; else, `false`.

## Since

3.0.0

## Example

```ts
import { isDetachedArrayBuffer } from '@openinf/util-types';

const buffer = new ArrayBuffer(8);

isDetachedArrayBuffer(buffer); // ↪ false

buffer.transfer();

isDetachedArrayBuffer(buffer); // ↪ true
```
