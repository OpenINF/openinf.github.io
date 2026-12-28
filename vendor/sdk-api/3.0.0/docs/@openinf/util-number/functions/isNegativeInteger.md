[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-number](../README.md) / isNegativeInteger

# Function: isNegativeInteger()

```ts
function isNegativeInteger(value: unknown): value is NegativeInteger;
```

Defined in: [packages/util-number/src/guards/is-negative-integer.ts:34](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-number/src/guards/is-negative-integer.ts#L34)

Detects whether `value` is an integer less than zero.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is NegativeInteger`

`true` if `value` is a negative integer; else, `false`.

## Since

3.0.0

## Example

```ts
import { isNegativeInteger } from '@openinf/util-number';

isNegativeInteger(-1); // ↪ true

isNegativeInteger(-1.5); // ↪ false

isNegativeInteger(1); // ↪ false
```
