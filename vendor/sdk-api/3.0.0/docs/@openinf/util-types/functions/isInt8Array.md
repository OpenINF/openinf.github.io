[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / isInt8Array

# Function: isInt8Array()

```ts
function isInt8Array(value: unknown): value is Int8Array<ArrayBufferLike>;
```

Defined in: [packages/util-array/src/guards/is-int8-array.ts:22](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-array/src/guards/is-int8-array.ts#L22)

Detects whether `value` is classified as an
[`Int8Array`](https://mdn.io/Global_Objects/Int8Array).

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is Int8Array<ArrayBufferLike>`

`true` if `value` is an `Int8Array`; else, `false`.

## Since

3.0.0

## Example

```ts
import { isInt8Array } from '@openinf/util-array';

isInt8Array(new Int8Array()); // ↪ true

isInt8Array([]); // ↪ false
```
