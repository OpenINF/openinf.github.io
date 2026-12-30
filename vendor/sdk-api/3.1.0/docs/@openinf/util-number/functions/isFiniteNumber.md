[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-number](../README.md) / isFiniteNumber

# Function: isFiniteNumber()

```ts
function isFiniteNumber(value: unknown): value is FiniteNumber;
```

Defined in: [packages/util-number/src/guards/is-finite-number.ts:35](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-number/src/guards/is-finite-number.ts#L35)

Detects whether `value` is a finite
[`Number`](https://mdn.io/Global_Objects/Number), i.e. neither
[`NaN`](https://mdn.io/Global_Objects/NaN) nor `Infinity`/`-Infinity`.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is FiniteNumber`

`true` if `value` is a finite number; else, `false`.

## Since

3.0.0

## Example

```ts
import { isFiniteNumber } from '@openinf/util-number';

isFiniteNumber(0); // ↪ true

isFiniteNumber(Infinity); // ↪ false

isFiniteNumber(NaN); // ↪ false

isFiniteNumber('0'); // ↪ false
```
