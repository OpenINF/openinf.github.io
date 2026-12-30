[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-array](../README.md) / isBigInt64Array

# Function: isBigInt64Array()

```ts
function isBigInt64Array(
  value: unknown,
): value is BigInt64Array<ArrayBufferLike>;
```

Defined in: [packages/util-array/src/guards/is-big-int64-array.ts:22](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-array/src/guards/is-big-int64-array.ts#L22)

Detects whether `value` is classified as a
[`BigInt64Array`](https://mdn.io/Global_Objects/BigInt64Array).

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is BigInt64Array<ArrayBufferLike>`

`true` if `value` is a `BigInt64Array`; else, `false`.

## Since

3.0.0

## Example

```ts
import { isBigInt64Array } from '@openinf/util-array';

isBigInt64Array(new BigInt64Array()); // ↪ true

isBigInt64Array([]); // ↪ false
```
