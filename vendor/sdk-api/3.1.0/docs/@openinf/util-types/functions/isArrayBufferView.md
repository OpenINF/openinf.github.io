[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / isArrayBufferView

# Function: isArrayBufferView()

```ts
function isArrayBufferView(
  value: unknown,
): value is ArrayBufferView<ArrayBufferLike>;
```

Defined in: [packages/util-types/src/guards/is-array-buffer-view.ts:35](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-types/src/guards/is-array-buffer-view.ts#L35)

Detects whether `value` is classified as an
[`ArrayBufferView`](https://developer.mozilla.org/en-US/docs/Web/API/ArrayBufferView),
which is a helper type representing `DataView` or any of the following
JavaScript [**TypedArray**](https://mdn.io/Global_Objects/TypedArray) types:

- [`Int8Array`](https://mdn.io/Global_Objects/Int8Array)
- [`Uint8Array`](https://mdn.io/Global_Objects/Uint8Array)
- [`Uint8ClampedArray`](https://mdn.io/Global_Objects/Uint8ClampedArray)
- [`Int16Array`](https://mdn.io/Global_Objects/Int16Array)
- [`Uint16Array`](https://mdn.io/Global_Objects/Uint16Array)
- [`Int32Array`](https://mdn.io/Global_Objects/Int32Array)
- [`Uint32Array`](https://mdn.io/Global_Objects/Uint32Array)
- [`BigInt64Array`](https://mdn.io/Global_Objects/BigInt64Array)
- [`BigUint64Array`](https://mdn.io/Global_Objects/BigUint64Array)
- [`Float16Array`](https://mdn.io/Global_Objects/Float16Array)
- [`Float32Array`](https://mdn.io/Global_Objects/Float32Array)
- [`Float64Array`](https://mdn.io/Global_Objects/Float64Array)

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is ArrayBufferView<ArrayBufferLike>`

`true` if `value` is an `ArrayBufferView`; else, `false`.

## Since

2.0.0

## Example

```ts
import { isArrayBufferView } from '@openinf/util-types';

isArrayBufferView(new DataView(new ArrayBuffer(16))); // ↪ true

isArrayBufferView(new BigUint64Array()); // ↪ true
```
