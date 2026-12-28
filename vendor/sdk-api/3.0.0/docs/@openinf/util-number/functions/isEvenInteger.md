[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-number](../README.md) / isEvenInteger

# Function: isEvenInteger()

```ts
function isEvenInteger(value: unknown): value is EvenInteger;
```

Defined in: [packages/util-number/src/guards/is-even-integer.ts:32](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-number/src/guards/is-even-integer.ts#L32)

Detects whether `value` is an even integer. Zero is even.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is EvenInteger`

`true` if `value` is an even integer; else, `false`.

## Since

3.0.0

## Example

```ts
import { isEvenInteger } from '@openinf/util-number';

isEvenInteger(4); // ↪ true

isEvenInteger(3); // ↪ false

isEvenInteger(4.2); // ↪ false
```
