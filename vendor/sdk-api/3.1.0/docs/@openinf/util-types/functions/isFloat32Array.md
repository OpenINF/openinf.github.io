[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / isFloat32Array

# Function: isFloat32Array()

```ts
function isFloat32Array(value: unknown): value is Float32Array<ArrayBufferLike>;
```

Defined in: [packages/util-array/src/guards/is-float32-array.ts:22](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-array/src/guards/is-float32-array.ts#L22)

Detects whether `value` is classified as a
[`Float32Array`](https://mdn.io/Global_Objects/Float32Array).

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is Float32Array<ArrayBufferLike>`

`true` if `value` is a `Float32Array`; else, `false`.

## Since

3.0.0

## Example

```ts
import { isFloat32Array } from '@openinf/util-array';

isFloat32Array(new Float32Array()); // ↪ true

isFloat32Array([]); // ↪ false
```
