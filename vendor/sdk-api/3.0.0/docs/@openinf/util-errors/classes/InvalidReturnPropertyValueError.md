[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-errors](../README.md) / InvalidReturnPropertyValueError

# Class: InvalidReturnPropertyValueError

Defined in: [packages/util-errors/src/exceptions/invalid-return-property-value-error.ts:21](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-errors/src/exceptions/invalid-return-property-value-error.ts#L21)

Thrown in case a function does not provide a valid value for one of
its returned object properties on execution. Node.js throws the same code
for a returned property of the wrong type, which is
[InvalidReturnPropertyTypeError](InvalidReturnPropertyTypeError.md) here.

## Since

1.0.0

## See

[`ERR_INVALID_RETURN_PROPERTY_VALUE`](https://nodejs.org/api/errors.html#ERR_INVALID_RETURN_PROPERTY_VALUE) in the Node.js documentation

## Extends

- `NodeTypeError`

## Constructors

### Constructor

```ts
new InvalidReturnPropertyValueError(
  funcName: string,
  propName: string,
  value: unknown,
  reason?: string,
): InvalidReturnPropertyValueError;
```

Defined in: [packages/util-errors/src/exceptions/invalid-return-property-value-error.ts:29](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-errors/src/exceptions/invalid-return-property-value-error.ts#L29)

Creates an `InvalidReturnPropertyValueError`.

#### Parameters

| Parameter | Type | Default value | Description |
| ------ | ------ | ------ | ------ |
| `funcName` | `string` | - | The name of the function returning the invalidity. |
| `propName` | `string` | - | The property name assigned the invalid value. |
| `value` | `unknown` | - | The actual invalid property value assigned. |
| `reason?` | `string` | `'is invalid'` | The reason for invalidity. |

#### Returns

`InvalidReturnPropertyValueError`

#### Overrides

`NodeTypeError.constructor`

## Properties

### code

```ts
code: string;
```

Defined in: [packages/util-errors/src/abstractions/node-error-abstraction.ts:65](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-errors/src/abstractions/node-error-abstraction.ts#L65)

#### Inherited from

`NodeTypeError.code`

***

### name

```ts
name: string;
```

Defined in: [packages/util-errors/src/abstractions/node-error-abstraction.ts:66](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-errors/src/abstractions/node-error-abstraction.ts#L66)

#### Inherited from

`NodeTypeError.name`

## Methods

### toString()

```ts
toString(): string;
```

Defined in: [packages/util-errors/src/abstractions/node-type-error.ts:17](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-errors/src/abstractions/node-type-error.ts#L17)

#### Returns

`string`

#### Inherited from

`NodeTypeError.toString`
