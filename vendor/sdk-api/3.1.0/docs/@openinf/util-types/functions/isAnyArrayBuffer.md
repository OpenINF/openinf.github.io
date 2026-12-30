[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / isAnyArrayBuffer

# Function: isAnyArrayBuffer()

```ts
function isAnyArrayBuffer(
  value: unknown,
): value is ArrayBuffer | SharedArrayBuffer;
```

Defined in: [packages/util-types/src/guards/is-any-array-buffer.ts:26](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-types/src/guards/is-any-array-buffer.ts#L26)

Detects whether `value` is classified as one of either
[`ArrayBuffer`](https://mdn.io/Global_Objects/ArrayBuffer) or
[`SharedArrayBuffer`](https://mdn.io/Global_Objects/SharedArrayBuffer).

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

value is ArrayBuffer \| SharedArrayBuffer

`true` if `value` is either array buffer; else, `false`.

## Since

2.0.0

## Example

```ts
import { isAnyArrayBuffer } from '@openinf/util-types';

isAnyArrayBuffer(new ArrayBuffer(16)); // ↪ true

isAnyArrayBuffer(new SharedArrayBuffer(16)); // ↪ true

isAnyArrayBuffer([]); // ↪ false
```
