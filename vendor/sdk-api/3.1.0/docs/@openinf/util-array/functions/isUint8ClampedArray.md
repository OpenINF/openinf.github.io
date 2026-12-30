[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-array](../README.md) / isUint8ClampedArray

# Function: isUint8ClampedArray()

```ts
function isUint8ClampedArray(
  value: unknown,
): value is Uint8ClampedArray<ArrayBufferLike>;
```

Defined in: [packages/util-array/src/guards/is-uint8-clamped-array.ts:22](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-array/src/guards/is-uint8-clamped-array.ts#L22)

Detects whether `value` is classified as a
[`Uint8ClampedArray`](https://mdn.io/Global_Objects/Uint8ClampedArray).

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is Uint8ClampedArray<ArrayBufferLike>`

`true` if `value` is a `Uint8ClampedArray`; else, `false`.

## Since

3.0.0

## Example

```ts
import { isUint8ClampedArray } from '@openinf/util-array';

isUint8ClampedArray(new Uint8ClampedArray()); // ↪ true

isUint8ClampedArray([]); // ↪ false
```
