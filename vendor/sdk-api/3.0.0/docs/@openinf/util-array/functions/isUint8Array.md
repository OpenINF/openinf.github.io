[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-array](../README.md) / isUint8Array

# Function: isUint8Array()

```ts
function isUint8Array(value: unknown): value is Uint8Array<ArrayBufferLike>;
```

Defined in: [packages/util-array/src/guards/is-uint8-array.ts:22](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-array/src/guards/is-uint8-array.ts#L22)

Detects whether `value` is classified as a
[`Uint8Array`](https://mdn.io/Global_Objects/Uint8Array).

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is Uint8Array<ArrayBufferLike>`

`true` if `value` is a `Uint8Array`; else, `false`.

## Since

3.0.0

## Example

```ts
import { isUint8Array } from '@openinf/util-array';

isUint8Array(new Uint8Array()); // ↪ true

isUint8Array([]); // ↪ false
```
