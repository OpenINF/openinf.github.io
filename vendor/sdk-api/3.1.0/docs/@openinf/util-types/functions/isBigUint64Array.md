[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / isBigUint64Array

# Function: isBigUint64Array()

```ts
function isBigUint64Array(
  value: unknown,
): value is BigUint64Array<ArrayBufferLike>;
```

Defined in: [packages/util-array/src/guards/is-big-uint64-array.ts:22](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-array/src/guards/is-big-uint64-array.ts#L22)

Detects whether `value` is classified as a
[`BigUint64Array`](https://mdn.io/Global_Objects/BigUint64Array).

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is BigUint64Array<ArrayBufferLike>`

`true` if `value` is a `BigUint64Array`; else, `false`.

## Since

3.0.0

## Example

```ts
import { isBigUint64Array } from '@openinf/util-array';

isBigUint64Array(new BigUint64Array()); // ↪ true

isBigUint64Array([]); // ↪ false
```
