[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / isUint16Array

# Function: isUint16Array()

```ts
function isUint16Array(value: unknown): value is Uint16Array<ArrayBufferLike>;
```

Defined in: [packages/util-array/src/guards/is-uint16-array.ts:22](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-array/src/guards/is-uint16-array.ts#L22)

Detects whether `value` is classified as a
[`Uint16Array`](https://mdn.io/Global_Objects/Uint16Array).

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is Uint16Array<ArrayBufferLike>`

`true` if `value` is a `Uint16Array`; else, `false`.

## Since

3.0.0

## Example

```ts
import { isUint16Array } from '@openinf/util-array';

isUint16Array(new Uint16Array()); // ↪ true

isUint16Array([]); // ↪ false
```
