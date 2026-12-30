[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-core](../README.md) / isNumber

# Function: isNumber()

```ts
function isNumber(value: unknown): value is number;
```

Defined in: [packages/util-core/src/guards/is-number.ts:33](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-core/src/guards/is-number.ts#L33)

Detects whether `value` is classified as a
[`Number`](https://mdn.io/Global_Objects/Number) primitive.

**Note:** To exclude `Infinity`, `-Infinity`, and `NaN`, which are
also classified as numbers, use `isFiniteNumber` from
`@openinf/util-number` instead.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is number`

`true` if `value` is a number; else, `false`.

## Since

3.0.0

## See

isNumberObject, isFiniteNumber, isInteger

## Example

```ts
import { isNumber } from '@openinf/util-core';

isNumber('0'); // ↪ false

isNumber(0); // ↪ true

isNumber(new Number(0)); // ↪ false

isNumber(Number.MIN_VALUE); // ↪ true

isNumber(NaN); // ↪ true

isNumber(Infinity); // ↪ true
```
