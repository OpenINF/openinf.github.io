[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-array](../README.md) / isUint32Array

# Function: isUint32Array()

```ts
function isUint32Array(value: unknown): value is Uint32Array<ArrayBufferLike>;
```

Defined in: [packages/util-array/src/guards/is-uint32-array.ts:22](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-array/src/guards/is-uint32-array.ts#L22)

Detects whether `value` is classified as a
[`Uint32Array`](https://mdn.io/Global_Objects/Uint32Array).

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is Uint32Array<ArrayBufferLike>`

`true` if `value` is a `Uint32Array`; else, `false`.

## Since

3.0.0

## Example

```ts
import { isUint32Array } from '@openinf/util-array';

isUint32Array(new Uint32Array()); // ↪ true

isUint32Array([]); // ↪ false
```
