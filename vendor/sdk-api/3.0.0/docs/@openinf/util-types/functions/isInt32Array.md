[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / isInt32Array

# Function: isInt32Array()

```ts
function isInt32Array(value: unknown): value is Int32Array<ArrayBufferLike>;
```

Defined in: [packages/util-array/src/guards/is-int32-array.ts:22](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-array/src/guards/is-int32-array.ts#L22)

Detects whether `value` is classified as an
[`Int32Array`](https://mdn.io/Global_Objects/Int32Array).

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is Int32Array<ArrayBufferLike>`

`true` if `value` is an `Int32Array`; else, `false`.

## Since

3.0.0

## Example

```ts
import { isInt32Array } from '@openinf/util-array';

isInt32Array(new Int32Array()); // ↪ true

isInt32Array([]); // ↪ false
```
