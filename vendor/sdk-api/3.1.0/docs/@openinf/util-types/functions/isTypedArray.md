[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / isTypedArray

# Function: isTypedArray()

```ts
function isTypedArray(value: unknown): value is TypedArray;
```

Defined in: [packages/util-array/src/guards/is-typed-array.ts:37](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-array/src/guards/is-typed-array.ts#L37)

Determines if value is one of the
[**TypedArray** element types](https://mdn.io/Global_Objects/TypedArray#typedarray_objects):

- [`Int8Array`](https://mdn.io/Global_Objects/Int8Array)
- [`Uint8Array`](https://mdn.io/Global_Objects/Uint8Array)
- [`Uint8ClampedArray`](https://mdn.io/Global_Objects/Uint8ClampedArray)
- [`Int16Array`](https://mdn.io/Global_Objects/Int16Array)
- [`Uint16Array`](https://mdn.io/Global_Objects/Uint16Array)
- [`Int32Array`](https://mdn.io/Global_Objects/Int32Array)
- [`Uint32Array`](https://mdn.io/Global_Objects/Uint32Array)
- [`Float16Array`](https://mdn.io/Global_Objects/Float16Array)
- [`Float32Array`](https://mdn.io/Global_Objects/Float32Array)
- [`Float64Array`](https://mdn.io/Global_Objects/Float64Array)
- [`BigInt64Array`](https://mdn.io/Global_Objects/BigInt64Array)
- [`BigUint64Array`](https://mdn.io/Global_Objects/BigUint64Array)

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is TypedArray`

`true` if `value` is a typed array; else, `false`.

## Since

3.0.0

## Example

```ts
import { isTypedArray } from '@openinf/util-array';

isTypedArray(new Uint8Array()); // ↪ true

isTypedArray([]); // ↪ false
```
