[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-number](../README.md) / isNonNegative

# Function: isNonNegative()

```ts
function isNonNegative(value: unknown): value is NonNegative;
```

Defined in: [packages/util-number/src/guards/is-non-negative.ts:32](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-number/src/guards/is-non-negative.ts#L32)

Detects whether `value` is a
[`Number`](https://mdn.io/Global_Objects/Number) that is zero or greater.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is NonNegative`

`true` if `value` is a non-negative number; else, `false`.

## Since

3.0.0

## Example

```ts
import { isNonNegative } from '@openinf/util-number';

isNonNegative(0); // ↪ true

isNonNegative(1.5); // ↪ true

isNonNegative(-1); // ↪ false
```
