[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-errors](../README.md) / InvalidPropertyValueError

# Class: InvalidPropertyValueError

Defined in: [packages/util-errors/src/exceptions/invalid-property-value-error.ts:18](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-errors/src/exceptions/invalid-property-value-error.ts#L18)

Thrown in case an object property is assigned an invalid or unsupported
value.

## Since

1.0.0

## Extends

- `NodeTypeError`

## Constructors

### Constructor

```ts
new InvalidPropertyValueError(
  objName: string,
  propName: string,
  value: unknown,
  reason?: string,
): InvalidPropertyValueError;
```

Defined in: [packages/util-errors/src/exceptions/invalid-property-value-error.ts:26](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-errors/src/exceptions/invalid-property-value-error.ts#L26)

Creates an `InvalidPropertyValueError`.

#### Parameters

| Parameter | Type | Default value | Description |
| ------ | ------ | ------ | ------ |
| `objName` | `string` | - | The name of the object in question. |
| `propName` | `string` | - | The property name assigned invalid value. |
| `value` | `unknown` | - | The actual invalid property value assigned. |
| `reason?` | `string` | `'is invalid'` | The reason for invalidity. |

#### Returns

`InvalidPropertyValueError`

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
