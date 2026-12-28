[**OpenINF**](../../README.md)

***

[OpenINF](../../packages.md) / @openinf/util-core

# @openinf/util-core

The shared vocabulary the rest of the SDK is written in: the `Guard` and
`Validator` types, `Tagged`, `Comparable`, `Equatable`, and one predicate per
elementary type test.

It has no dependencies, so a package needing only that vocabulary does not have
to depend on all of
[`@openinf/util`](https://www.npmjs.com/package/@openinf/util). That is also
what lets the rest of the workspace layer cleanly on top of it.

## Installation

```bash
npm install @openinf/util-core
```

## Usage

```ts
import { isString, type Guard } from '@openinf/util-core';

isString('hi'); // ↪ true
```

### Checking the shape of data

Guards are made from other guards, down to the smallest part of a value. The
shape is given to the guard, and TypeScript checks that the two agree:

```ts
import {
  hasInterface,
  isArrayOf,
  isOneOf,
  isString,
  toStandardSchema,
} from '@openinf/util-core';

interface Article {
  title: string;
  state: 'draft' | 'published';
  tags: string[];
}

const isArticle = hasInterface<Article>('Article', {
  title: isString,
  state: isOneOf('draft', 'published'),
  tags: isArrayOf(isString),
});

isArticle({ title: 'Hello', state: 'draft', tags: [] }); // ↪ true

// For a form, router or API library that takes any Standard Schema:
const schema = toStandardSchema(isArticle);
const result = schema['~standard'].validate({
  title: 'Hello',
  state: 'new',
  tags: [1],
});

result.issues?.map(({ path }) => path.join('.')); // ↪ ['state', 'tags.0']
```

## What belongs here

The parts of the ECMAScript specification that every other package is built on,
and nothing else:

1. The language types of section 6, with one guard per type: `isUndefined`,
   `isNull`, `isBoolean`, `isString`, `isSymbol`, `isNumber`, `isBigInt` and
   `isObject`. Also the unions over them, `isNullish`, `isNonNullish`,
   `isDefined`, `isPrimitive` and `isObjectLike`, and the types that name them,
   such as `Primitive` and `Nullish`.
2. Testing and comparison, from section 7.2: `isArray` for IsArray and
   `isFunction` for IsCallable, with what every guard is made from: `Guard`,
   `Validator`, `HasExpectation`, `and`, `or`, `not`, `optional`, `isOneOf`,
   `isArrayOf`, `isTupleOf`, `isRecordOf`, `hasInterface`, `isAny` and
   `isUnknown`. `toStandardSchema` hands a guard to other libraries.
3. The types of the shared vocabulary: `Tag`, `Tagged`, `Comparable`,
   `Equatable`, `ComparisonResult`, `Narrowable`, `AnyFunction`,
   `AnyConstructor`, `AnyObject` and `Arrayish`.

A guard about a particular kind of built-in object belongs with that object
instead. An integer range, a `Date` and a `Map` each have a chapter of the
specification, and a package that follows it. That is what keeps this package
free of dependencies: nothing here needs anything more specific than itself.

Most consumers should reach for
[`@openinf/util`](https://www.npmjs.com/package/@openinf/util), which re-exports
everything here alongside its full set of type guards.

## Requirements

TypeScript 6 or newer, which CI type-checks the published declarations with, and
a `module` and `moduleResolution` pair that reads an `exports` map:

- `node16` with `node16`
- `nodenext` with `nodenext`
- `commonjs`, `esnext`, or `preserve` with `bundler`

## Documentation

The API reference for `@openinf/util-core` and the other OpenINF packages is on
the [OpenINF portal](https://open.inf.is/docs/sdk/), one version per release.

## Data Types and Values

- [AnyConstructor](type-aliases/AnyConstructor.md)
- [AnyFunction](type-aliases/AnyFunction.md)
- [AnyObject](type-aliases/AnyObject.md)
- [Narrowable](type-aliases/Narrowable.md)
- [Nullish](type-aliases/Nullish.md)
- [ObjectLike](type-aliases/ObjectLike.md)
- [Primitive](type-aliases/Primitive.md)
- [Tag](type-aliases/Tag.md)
- [Tagged](type-aliases/Tagged.md)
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
- [isPrimitive](functions/isPrimitive.md)
- [isPropertyKey](functions/isPropertyKey.md)
- [isString](functions/isString.md)
- [isSymbol](functions/isSymbol.md)
- [isUndefined](functions/isUndefined.md)
- [isUnknown](functions/isUnknown.md)

## Fundamental Objects

- [isRecordOf](functions/isRecordOf.md)

## Indexed Collections

- [Arrayish](type-aliases/Arrayish.md)
- [isArray](functions/isArray.md)
- [isArrayOf](functions/isArrayOf.md)
- [isTupleOf](functions/isTupleOf.md)

## Testing and Comparison Operations

- [Comparable](interfaces/Comparable.md)
- [Equatable](interfaces/Equatable.md)
- [HasExpectation](interfaces/HasExpectation.md)
- [StandardIssue](interfaces/StandardIssue.md)
- [StandardSchema](interfaces/StandardSchema.md)
- [ComparisonResult](type-aliases/ComparisonResult.md)
- [Guard](type-aliases/Guard.md)
- [GuardedType](type-aliases/GuardedType.md)
- [InterfaceValidators](type-aliases/InterfaceValidators.md)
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
