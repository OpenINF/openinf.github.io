[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-number](../README.md) / isNegativeZero

# Function: isNegativeZero()

```ts
function isNegativeZero(value: unknown): value is NegativeZero;
```

Defined in: [packages/util-number/src/guards/is-negative-zero.ts:33](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-number/src/guards/is-negative-zero.ts#L33)

Detects whether `value` is `-0`, the negative zero the specification keeps
apart from `+0` throughout.

`===` cannot tell them apart, since `-0 === 0`, and neither can a comparison
against `0`. `Object.is`, which performs SameValue, can, and that is what
this asks.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is NegativeZero`

`true` if `value` is `-0`; else, `false`.

## Since

3.0.0

## Example

```ts
import { isNegativeZero } from '@openinf/util-number';

isNegativeZero(-0); // ↪ true

isNegativeZero(0); // ↪ false
```
