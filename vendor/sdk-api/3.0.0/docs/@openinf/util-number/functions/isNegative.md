[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-number](../README.md) / isNegative

# Function: isNegative()

```ts
function isNegative(value: unknown): value is Negative;
```

Defined in: [packages/util-number/src/guards/is-negative.ts:34](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-number/src/guards/is-negative.ts#L34)

Detects whether `value` is a
[`Number`](https://mdn.io/Global_Objects/Number) less than zero.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is Negative`

`true` if `value` is negative; else, `false`.

## Since

3.0.0

## Example

```ts
import { isNegative } from '@openinf/util-number';

isNegative(-1); // ↪ true

isNegative(0); // ↪ false

isNegative(1); // ↪ false
```
