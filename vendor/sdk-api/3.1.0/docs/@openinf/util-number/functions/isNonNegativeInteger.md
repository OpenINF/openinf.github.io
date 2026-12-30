[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-number](../README.md) / isNonNegativeInteger

# Function: isNonNegativeInteger()

```ts
function isNonNegativeInteger(value: unknown): value is NonNegativeInteger;
```

Defined in: [packages/util-number/src/guards/is-non-negative-integer.ts:32](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-number/src/guards/is-non-negative-integer.ts#L32)

Detects whether `value` is an integer that is zero or greater.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is NonNegativeInteger`

`true` if `value` is a non-negative integer; else, `false`.

## Since

3.0.0

## Example

```ts
import { isNonNegativeInteger } from '@openinf/util-number';

isNonNegativeInteger(0); // ↪ true

isNonNegativeInteger(1.5); // ↪ false

isNonNegativeInteger(-1); // ↪ false
```
