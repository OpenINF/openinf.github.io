[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-number](../README.md) / isOddInteger

# Function: isOddInteger()

```ts
function isOddInteger(value: unknown): value is OddInteger;
```

Defined in: [packages/util-number/src/guards/is-odd-integer.ts:32](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-number/src/guards/is-odd-integer.ts#L32)

Detects whether `value` is an odd integer.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is OddInteger`

`true` if `value` is an odd integer; else, `false`.

## Since

3.0.0

## Example

```ts
import { isOddInteger } from '@openinf/util-number';

isOddInteger(3); // ↪ true

isOddInteger(-3); // ↪ true

isOddInteger(4); // ↪ false
```
