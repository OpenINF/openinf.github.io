[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-number](../README.md) / isPositive

# Function: isPositive()

```ts
function isPositive(value: unknown): value is Positive;
```

Defined in: [packages/util-number/src/guards/is-positive.ts:34](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-number/src/guards/is-positive.ts#L34)

Detects whether `value` is a
[`Number`](https://mdn.io/Global_Objects/Number) greater than zero.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is Positive`

`true` if `value` is positive; else, `false`.

## Since

3.0.0

## Example

```ts
import { isPositive } from '@openinf/util-number';

isPositive(1); // ↪ true

isPositive(0); // ↪ false

isPositive(-1); // ↪ false
```
