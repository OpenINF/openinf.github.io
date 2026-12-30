[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-errors](../README.md) / InvalidPropertyTypeError

# Class: InvalidPropertyTypeError

Defined in: [packages/util-errors/src/exceptions/invalid-property-type-error.ts:18](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-errors/src/exceptions/invalid-property-type-error.ts#L18)

Thrown in case an object property is assigned a value of an invalid or
unsupported type.

## Since

1.0.0

## Extends

- `NodeTypeError`

## Constructors

### Constructor

```ts
new InvalidPropertyTypeError(
  objName: string,
  propName: string,
  expected: string | readonly string[],
  value: unknown,
): InvalidPropertyTypeError;
```

Defined in: [packages/util-errors/src/exceptions/invalid-property-type-error.ts:26](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-errors/src/exceptions/invalid-property-type-error.ts#L26)

Creates an `InvalidPropertyTypeError`.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `objName` | `string` | The name of the object in question. |
| `propName` | `string` | The property name assigned value of invalid type. |
| `expected` | <code class="sdk-type">string \| readonly string[]</code> | The property type(s) expected. |
| `value` | `unknown` | The actual property value of invalid type assigned. |

#### Returns

`InvalidPropertyTypeError`

#### Overrides

`NodeTypeError.constructor`

## Properties

### code

```ts
code: string;
```

Defined in: [packages/util-errors/src/abstractions/node-error-abstraction.ts:65](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-errors/src/abstractions/node-error-abstraction.ts#L65)

#### Inherited from

`NodeTypeError.code`

***

### name

```ts
name: string;
```

Defined in: [packages/util-errors/src/abstractions/node-error-abstraction.ts:66](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-errors/src/abstractions/node-error-abstraction.ts#L66)

#### Inherited from

`NodeTypeError.name`

## Methods

### toString()

```ts
toString(): string;
```

Defined in: [packages/util-errors/src/abstractions/node-type-error.ts:17](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-errors/src/abstractions/node-type-error.ts#L17)

#### Returns

`string`

#### Inherited from

`NodeTypeError.toString`
