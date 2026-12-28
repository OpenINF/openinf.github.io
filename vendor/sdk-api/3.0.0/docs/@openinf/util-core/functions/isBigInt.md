[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-core](../README.md) / isBigInt

# Function: isBigInt()

```ts
function isBigInt(value: unknown): value is bigint;
```

Defined in: [packages/util-core/src/guards/is-big-int.ts:26](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-core/src/guards/is-big-int.ts#L26)

Detects whether `value` is classified as a
[`BigInt`](https://mdn.io/BigInt) primitive.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is bigint`

`true` if `value` is a bigint; else, `false`.

## Since

3.0.0

## Example

```ts
import { isBigInt } from '@openinf/util-core';

isBigInt(3); // ↪ false

isBigInt(3n); // ↪ true

isBigInt(4.4); // ↪ false

isBigInt(Object(5n)); // ↪ false
```
