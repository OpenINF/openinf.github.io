[**OpenINF**](../../README.md)

***

[OpenINF](../../packages.md) / @openinf/util-object

# @openinf/util-object

Object utilities for reading, comparing, and reshaping object contents:
ownership and shape checks such as `hasOwn` and `isPlainObject`, shallow and
deep comparison, cloning, merging, mixing in, and omitting keys.

It also holds the guards for section 20 of the ECMAScript specification,
Fundamental Objects, beyond the language types in `@openinf/util-core`:
`isError` and `isNativeError` for Error objects, `isBooleanObject` and
`isSymbolObject` for the boxed forms, and `isArgumentsObject` for the arguments
exotic object of section 10.4.4.

## Installation

```bash
npm install @openinf/util-object
```

## Usage

```ts
import { hasOwn } from '@openinf/util-object';

const value: object = JSON.parse('{ "id": 7 }');

hasOwn(value, 'id'); // ↪ true

if (hasOwn(value, 'id')) {
  value.id; // ↪ narrowed to `unknown`, no cast needed
}
```

## Requirements

TypeScript 6 or newer, which CI type-checks the published declarations with, and
a `module` and `moduleResolution` pair that reads an `exports` map:

- `node16` with `node16`
- `nodenext` with `nodenext`
- `commonjs`, `esnext`, or `preserve` with `bundler`

## Documentation

The API reference for `@openinf/util-object` and the other OpenINF packages is
on the [OpenINF portal](https://open.inf.is/docs/sdk/), one version per release.

## Data Types and Values

- [AnyConstructor](type-aliases/AnyConstructor.md)
- [AnyFunction](type-aliases/AnyFunction.md)
- [AnyObject](type-aliases/AnyObject.md)
- [ObjectOfType](type-aliases/ObjectOfType.md)
- [ObjectTypeName](type-aliases/ObjectTypeName.md)
- [Primitive](type-aliases/Primitive.md)
- [PrimitiveTypeName](type-aliases/PrimitiveTypeName.md)
- [TypedArrayTypeName](type-aliases/TypedArrayTypeName.md)
- [TypeName](type-aliases/TypeName.md)
- [objectTypeNames](variables/objectTypeNames.md)
- [primitiveTypeNames](variables/primitiveTypeNames.md)
- [typedArrayTypeNames](variables/typedArrayTypeNames.md)
- [getObjectType](functions/getObjectType.md)
- [isObjectOfType](functions/isObjectOfType.md)
- [isObjectTypeName](functions/isObjectTypeName.md)
- [isOfType](functions/isOfType.md)
- [isPrimitiveTypeName](functions/isPrimitiveTypeName.md)
- [isTypedArrayName](functions/isTypedArrayName.md)
- [type](functions/type.md)

## Exotic Objects

- [isArgumentsObject](functions/isArgumentsObject.md)

## Fundamental Objects

- [AccessorDescriptor](interfaces/AccessorDescriptor.md)
- [DataDescriptor](interfaces/DataDescriptor.md)
- [MapLike](interfaces/MapLike.md)
- [Named](interfaces/Named.md)
- [Object](interfaces/Object.md)
- [ObjectConstructor](interfaces/ObjectConstructor.md)
- [PropertyDescriptor](interfaces/PropertyDescriptor.md)
- [PropertyDescriptorMap](interfaces/PropertyDescriptorMap.md)
- [NonEmptyObject](type-aliases/NonEmptyObject.md)
- [PlainObject](type-aliases/PlainObject.md)
- [assertIsNamed](functions/assertIsNamed.md)
- [clone](functions/clone.md)
- [create](functions/create.md)
- [createClassWrapper](functions/createClassWrapper.md)
- [deepAssign](functions/deepAssign.md)
- [deepMerge](functions/deepMerge.md)
- [deepMixin](functions/deepMixin.md)
- [equalOwnProperties](functions/equalOwnProperties.md)
- [getAllKeys](functions/getAllKeys.md)
- [getConstructorOf](functions/getConstructorOf.md)
- [getEntries](functions/getEntries.md)
- [getFunctionName](functions/getFunctionName.md)
- [getOwnKeys](functions/getOwnKeys.md)
- [getProperty](functions/getProperty.md)
- [getPropertyDescriptor](functions/getPropertyDescriptor.md)
- [has](functions/has.md)
- [hasOwn](functions/hasOwn.md)
- [isAccessorDescriptor](functions/isAccessorDescriptor.md)
- [isBooleanObject](functions/isBooleanObject.md)
- [isClass](functions/isClass.md)
- [isDataDescriptor](functions/isDataDescriptor.md)
- [isEmptyObject](functions/isEmptyObject.md)
- [isError](functions/isError.md)
- [isMapLike](functions/isMapLike.md)
- [isNamed](functions/isNamed.md)
- [isNativeError](functions/isNativeError.md)
- [isNonEmptyObject](functions/isNonEmptyObject.md)
- [isPlainObject](functions/isPlainObject.md)
- [isSymbolObject](functions/isSymbolObject.md)
- [memo](functions/memo.md)
- [mixin](functions/mixin.md)
- [objectsEqualShallow](functions/objectsEqualShallow.md)
- [omit](functions/omit.md)
- [ownProperty](functions/ownProperty.md)

## Indexed Collections

- [getOwnValues](functions/getOwnValues.md)

## Testing and Comparison Operations

- [PropertyValidators](interfaces/PropertyValidators.md)
- [ExtractProperties](type-aliases/ExtractProperties.md)
- [hasProperties](functions/hasProperties.md)
- [isConstructor](functions/isConstructor.md)
