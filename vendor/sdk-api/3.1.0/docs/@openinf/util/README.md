[**OpenINF**](../../README.md)

***

[OpenINF](../../packages.md) / @openinf/util

# @openinf/util

Type guards, assertion helpers, and function argument validators covering every
ECMAScript primitive.

The guards are not ordinary type-check shorthands. Each carries an `expectation`
describing what it tests, which the assertion helpers and argument validators
read to build their error messages, so a guard doubles as the specification for
its own check.

## Installation

```bash
npm install @openinf/util
```

## Usage

```ts
import { and, isInteger, isPositive, isValidDate } from '@openinf/util';

isValidDate(new Date('nope')); // ↪ false — a Date, but not a usable one
isInteger(3); // ↪ true

// Guards compose, and the combined guard keeps a combined expectation.
const isPositiveInteger = and(isInteger, isPositive);
isPositiveInteger(3); // ↪ true
```

Argument validators throw the corresponding `@openinf/util-errors` exception, so
a caller can catch by class:

```ts
import { validateString } from '@openinf/util';
import { InvalidArgTypeError } from '@openinf/util-errors';

try {
  validateString(42, 'name');
} catch (error) {
  error instanceof InvalidArgTypeError; // ↪ true
}
```

## Relationship to the other packages

This package re-exports four others in full, so importing from either name gives
you the same function:

- [`@openinf/util-core`](https://www.npmjs.com/package/@openinf/util-core) holds
  the shared vocabulary every `@openinf` package builds on: the `Guard` and
  `Validator` types, `Tagged`, `Comparable`, `Equatable`, the language type
  guards such as `isString` and `isNumber`, and the ones that make guards from
  others, such as `isArrayOf` and `hasInterface`. It has no dependencies.
- [`@openinf/util-number`](https://www.npmjs.com/package/@openinf/util-number)
  holds the number guards: `isInteger`, `isInt32`, `isUint32`, `isLength`,
  `isNaN` and the sign checks.
- [`@openinf/util-date`](https://www.npmjs.com/package/@openinf/util-date) holds
  the date guards: `isDate`, `isValidDate`, and one for each `Temporal` type.
- [`@openinf/util-string`](https://www.npmjs.com/package/@openinf/util-string)
  holds the string and regular expression guards, such as `isRegExp` and
  `isEmptyString`.

Depend on one of those directly if it is all you need; depend on this package
for the full set of guards, validators, and helpers.

## Requirements

TypeScript 6 or newer, which CI type-checks the published declarations with, and
a `module` and `moduleResolution` pair that reads an `exports` map:

- `node16` with `node16`
- `nodenext` with `nodenext`
- `commonjs`, `esnext`, or `preserve` with `bundler`

It re-exports `@openinf/util-date`, whose declarations name `Temporal`, so `lib`
needs `esnext.temporal`, or all of `esnext`. It also refers to Node's `Buffer`
and, through `@openinf/util-array`, to `Float16Array`, so it needs `@types/node`
installed and `node` in `types`, which TypeScript 6 no longer fills in by
itself. Unless `lib` has `es2025` or later, that has to be `@types/node` 24 or
later, since earlier releases do not declare `Float16Array`.

## Documentation

The API reference for `@openinf/util` and the other OpenINF packages is on the
[OpenINF portal](https://open.inf.is/docs/sdk/), one version per release.

## Control Abstraction Objects

- [isIterator](functions/isIterator.md)

## Data Types and Values

- [ConformanceDescriptor](interfaces/ConformanceDescriptor.md)
- [AnyConstructor](type-aliases/AnyConstructor.md)
- [AnyFunction](type-aliases/AnyFunction.md)
- [AnyObject](type-aliases/AnyObject.md)
- [Narrowable](type-aliases/Narrowable.md)
- [Nullish](type-aliases/Nullish.md)
- [ObjectLike](type-aliases/ObjectLike.md)
- [ObjectOfType](type-aliases/ObjectOfType.md)
- [ObjectTypeName](type-aliases/ObjectTypeName.md)
- [Primitive](type-aliases/Primitive.md)
- [PrimitiveTypeName](type-aliases/PrimitiveTypeName.md)
- [Tag](type-aliases/Tag.md)
- [Tagged](type-aliases/Tagged.md)
- [TypedArrayTypeName](type-aliases/TypedArrayTypeName.md)
- [TypeName](type-aliases/TypeName.md)
- [getObjectType](variables/getObjectType.md)
- [objectTypeNames](variables/objectTypeNames.md)
- [primitiveTypeNames](variables/primitiveTypeNames.md)
- [typedArrayTypeNames](variables/typedArrayTypeNames.md)
- [assertIsDefined](functions/assertIsDefined.md)
- [isAny](functions/isAny.md)
- [isBigInt](functions/isBigInt.md)
- [isBoolean](functions/isBoolean.md)
- [isDefined](functions/isDefined.md)
- [isNonNullish](functions/isNonNullish.md)
- [isNull](functions/isNull.md)
- [isNullish](functions/isNullish.md)
- [isNumber](functions/isNumber.md)
- [isObject](functions/isObject.md)
- [isObjectLike](functions/isObjectLike.md)
- [isObjectOfType](functions/isObjectOfType.md)
- [isObjectTypeName](functions/isObjectTypeName.md)
- [isOfType](functions/isOfType.md)
- [isPrimitive](functions/isPrimitive.md)
- [isPrimitiveTypeName](functions/isPrimitiveTypeName.md)
- [isPropertyKey](functions/isPropertyKey.md)
- [isString](functions/isString.md)
- [isSymbol](functions/isSymbol.md)
- [isTypedArrayName](functions/isTypedArrayName.md)
- [isUndefined](functions/isUndefined.md)
- [isUnknown](functions/isUnknown.md)
- [validateBoolean](functions/validateBoolean.md)
- [validateNumber](functions/validateNumber.md)
- [validateObject](functions/validateObject.md)
- [validateString](functions/validateString.md)

## Fundamental Objects

- [generateArgumentErrorMessage](functions/generateArgumentErrorMessage.md)
- [isError](functions/isError.md)
- [isRecordOf](functions/isRecordOf.md)
- [validateArgCount](functions/validateArgCount.md)

## Hosts and Implementations

- [URLString](type-aliases/URLString.md)
- [isBrowser](variables/isBrowser.md)
- [isNode](variables/isNode.md)
- [isBuffer](functions/isBuffer.md)
- [isURLString](functions/isURLString.md)

## Indexed Collections

- [Arrayish](type-aliases/Arrayish.md)
- [isArray](functions/isArray.md)
- [isArrayOf](functions/isArrayOf.md)
- [isTupleOf](functions/isTupleOf.md)
- [validateArray](functions/validateArray.md)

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
- [ValidDate](type-aliases/ValidDate.md)
- [isBigIntObject](functions/isBigIntObject.md)
- [isDate](functions/isDate.md)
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
- [isTemporalDuration](functions/isTemporalDuration.md)
- [isTemporalInstant](functions/isTemporalInstant.md)
- [isTemporalPlainDate](functions/isTemporalPlainDate.md)
- [isTemporalPlainDateTime](functions/isTemporalPlainDateTime.md)
- [isTemporalPlainMonthDay](functions/isTemporalPlainMonthDay.md)
- [isTemporalPlainTime](functions/isTemporalPlainTime.md)
- [isTemporalPlainYearMonth](functions/isTemporalPlainYearMonth.md)
- [isTemporalZonedDateTime](functions/isTemporalZonedDateTime.md)
- [isValidDate](functions/isValidDate.md)
- [maybeUnboxNumber](functions/maybeUnboxNumber.md)
- [validateInteger](functions/validateInteger.md)

## Structured Data

- [JSONString](type-aliases/JSONString.md)
- [isJSONString](functions/isJSONString.md)
- [validateBuffer](functions/validateBuffer.md)

## Testing and Comparison Operations

- [Comparable](interfaces/Comparable.md)
- [Equatable](interfaces/Equatable.md)
- [HasExpectation](interfaces/HasExpectation.md)
- [HasJsonSchema](interfaces/HasJsonSchema.md)
- [OptionalGuard](interfaces/OptionalGuard.md)
- [StandardIssue](interfaces/StandardIssue.md)
- [StandardSchema](interfaces/StandardSchema.md)
- [ComparisonResult](type-aliases/ComparisonResult.md)
- [Guard](type-aliases/Guard.md)
- [GuardedType](type-aliases/GuardedType.md)
- [InterfaceValidators](type-aliases/InterfaceValidators.md)
- [InterfaceValidatorsWithOptional](type-aliases/InterfaceValidatorsWithOptional.md)
- [JsonSchema](type-aliases/JsonSchema.md)
- [JsonSchemaConverter](type-aliases/JsonSchemaConverter.md)
- [NegatedGuard](type-aliases/NegatedGuard.md)
- [OneOfGuard](type-aliases/OneOfGuard.md)
- [Refused](type-aliases/Refused.md)
- [Validator](type-aliases/Validator.md)
- [and](functions/and.md)
- [hasInterface](functions/hasInterface.md)
- [isFunction](functions/isFunction.md)
- [isOneOf](functions/isOneOf.md)
- [not](functions/not.md)
- [optional](functions/optional.md)
- [or](functions/or.md)
- [toStandardSchema](functions/toStandardSchema.md)
- [validateFunction](functions/validateFunction.md)
- [validateOneOf](functions/validateOneOf.md)
- [withDescription](functions/withDescription.md)

## Text Processing

- [BlankString](type-aliases/BlankString.md)
- [Email](type-aliases/Email.md)
- [NonBlankString](type-aliases/NonBlankString.md)
- [NonEmptyString](type-aliases/NonEmptyString.md)
- [NumericString](type-aliases/NumericString.md)
- [StringContaining](type-aliases/StringContaining.md)
- [StringNotContaining](type-aliases/StringNotContaining.md)
- [WellFormedString](type-aliases/WellFormedString.md)
- [isBlankString](functions/isBlankString.md)
- [isEmail](functions/isEmail.md)
- [isEmptyString](functions/isEmptyString.md)
- [isNonBlankString](functions/isNonBlankString.md)
- [isNonEmptyString](functions/isNonEmptyString.md)
- [isNumericString](functions/isNumericString.md)
- [isRegExp](functions/isRegExp.md)
- [isStringContaining](functions/isStringContaining.md)
- [isStringNotContaining](functions/isStringNotContaining.md)
- [isStringObject](functions/isStringObject.md)
- [isWellFormedString](functions/isWellFormedString.md)

## Type Conversion

- [Falsy](type-aliases/Falsy.md)
- [Int16](type-aliases/Int16.md)
- [Int32](type-aliases/Int32.md)
- [Int8](type-aliases/Int8.md)
- [Length](type-aliases/Length.md)
- [Uint16](type-aliases/Uint16.md)
- [Uint32](type-aliases/Uint32.md)
- [Uint8](type-aliases/Uint8.md)
- [isFalsy](functions/isFalsy.md)
- [isInt16](functions/isInt16.md)
- [isInt32](functions/isInt32.md)
- [isInt8](functions/isInt8.md)
- [isLength](functions/isLength.md)
- [isTruthy](functions/isTruthy.md)
- [isUint16](functions/isUint16.md)
- [isUint32](functions/isUint32.md)
- [isUint8](functions/isUint8.md)
- [validateInt32](functions/validateInt32.md)
- [validateUint32](functions/validateUint32.md)
