[**OpenINF**](../../README.md)

***

[OpenINF](../../packages.md) / @openinf/util-number

# @openinf/util-number

Guards for ECMAScript numbers, following sections 21.1 and 21.2 of the
specification, Number and BigInt, and the numeric conversions of section 7.1.
That covers integers and their sign, the 32-bit ranges `ToInt32` and `ToUint32`
produce, the lengths `ToLength` produces, and the boxed `Number` and `BigInt`
objects.

The number guards narrow to branded types such as `Integer` and `Uint32`, so a
value checked once carries the check with it. There is a guard for each range a
conversion produces, `isInt8` through `isUint32`, one for the safe integers,
`isSafeInteger`, and one for `-0`, `isNegativeZero`, which the operators cannot
tell from `0`.

It depends only on
[`@openinf/util-core`](https://www.npmjs.com/package/@openinf/util-core), which
supplies the `isNumber` type guard these refine.

## Installation

```bash
npm install @openinf/util-number
```

## Usage

```ts
import { isInteger, isUint32 } from '@openinf/util-number';

isInteger(4); // ↪ true
isInteger(4.5); // ↪ false
isUint32(-1); // ↪ false
```

## Requirements

TypeScript 6 or newer, which CI type-checks the published declarations with, and
a `module` and `moduleResolution` pair that reads an `exports` map:

- `node16` with `node16`
- `nodenext` with `nodenext`
- `commonjs`, `esnext`, or `preserve` with `bundler`

## Documentation

The API reference for `@openinf/util-number` and the other OpenINF packages is
on the [OpenINF portal](https://open.inf.is/docs/sdk/), one version per release.

## Numbers and Dates

- [EvenInteger](type-aliases/EvenInteger.md)
- [FiniteNumber](type-aliases/FiniteNumber.md)
- [Infinite](type-aliases/Infinite.md)
- [Integer](type-aliases/Integer.md)
- [NaN](type-aliases/NaN.md)
- [Negative](type-aliases/Negative.md)
- [NegativeInteger](type-aliases/NegativeInteger.md)
- [NegativeZero](type-aliases/NegativeZero.md)
- [NonNegative](type-aliases/NonNegative.md)
- [NonNegativeInteger](type-aliases/NonNegativeInteger.md)
- [OddInteger](type-aliases/OddInteger.md)
- [Positive](type-aliases/Positive.md)
- [PositiveInteger](type-aliases/PositiveInteger.md)
- [SafeInteger](type-aliases/SafeInteger.md)
- [isBigIntObject](functions/isBigIntObject.md)
- [isEvenInteger](functions/isEvenInteger.md)
- [isFiniteNumber](functions/isFiniteNumber.md)
- [isInfinite](functions/isInfinite.md)
- [isInteger](functions/isInteger.md)
- [isNaN](functions/isNaN.md)
- [isNegative](functions/isNegative.md)
- [isNegativeInteger](functions/isNegativeInteger.md)
- [isNegativeZero](functions/isNegativeZero.md)
- [isNonNegative](functions/isNonNegative.md)
- [isNonNegativeInteger](functions/isNonNegativeInteger.md)
- [isNumberObject](functions/isNumberObject.md)
- [isOddInteger](functions/isOddInteger.md)
- [isPositive](functions/isPositive.md)
- [isPositiveInteger](functions/isPositiveInteger.md)
- [isSafeInteger](functions/isSafeInteger.md)
- [maybeUnboxNumber](functions/maybeUnboxNumber.md)

## Type Conversion

- [Int16](type-aliases/Int16.md)
- [Int32](type-aliases/Int32.md)
- [Int8](type-aliases/Int8.md)
- [Length](type-aliases/Length.md)
- [Uint16](type-aliases/Uint16.md)
- [Uint32](type-aliases/Uint32.md)
- [Uint8](type-aliases/Uint8.md)
- [isInt16](functions/isInt16.md)
- [isInt32](functions/isInt32.md)
- [isInt8](functions/isInt8.md)
- [isLength](functions/isLength.md)
- [isUint16](functions/isUint16.md)
- [isUint32](functions/isUint32.md)
- [isUint8](functions/isUint8.md)
