[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-array](../README.md) / isFloat64Array

# Function: isFloat64Array()

```ts
function isFloat64Array(value: unknown): value is Float64Array<ArrayBufferLike>;
```

Defined in: [packages/util-array/src/guards/is-float64-array.ts:22](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-array/src/guards/is-float64-array.ts#L22)

Detects whether `value` is classified as a
[`Float64Array`](https://mdn.io/Global_Objects/Float64Array).

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is Float64Array<ArrayBufferLike>`

`true` if `value` is a `Float64Array`; else, `false`.

## Since

3.0.0

## Example

```ts
import { isFloat64Array } from '@openinf/util-array';

isFloat64Array(new Float64Array()); // ↪ true

isFloat64Array([]); // ↪ false
```
