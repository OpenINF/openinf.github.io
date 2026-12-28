[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-number](../README.md) / isPositiveInteger

# Function: isPositiveInteger()

```ts
function isPositiveInteger(value: unknown): value is PositiveInteger;
```

Defined in: [packages/util-number/src/guards/is-positive-integer.ts:34](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-number/src/guards/is-positive-integer.ts#L34)

Detects whether `value` is an integer greater than zero.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is PositiveInteger`

`true` if `value` is a positive integer; else, `false`.

## Since

3.0.0

## Example

```ts
import { isPositiveInteger } from '@openinf/util-number';

isPositiveInteger(1); // ↪ true

isPositiveInteger(1.5); // ↪ false

isPositiveInteger(-1); // ↪ false
```
