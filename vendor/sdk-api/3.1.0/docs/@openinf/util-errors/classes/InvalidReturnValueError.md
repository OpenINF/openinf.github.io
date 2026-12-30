[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-errors](../README.md) / InvalidReturnValueError

# Class: InvalidReturnValueError

Defined in: [packages/util-errors/src/exceptions/invalid-return-value-error.ts:20](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-errors/src/exceptions/invalid-return-value-error.ts#L20)

Thrown in case a function does not return an expected valid value on
execution. Node.js throws the same code for a return value of the wrong
type, which is [InvalidReturnTypeError](InvalidReturnTypeError.md) here.

## Since

1.0.0

## See

[`ERR_INVALID_RETURN_VALUE`](https://nodejs.org/api/errors.html#ERR_INVALID_RETURN_VALUE) in the Node.js documentation

## Extends

- `NodeTypeError`

## Constructors

### Constructor

```ts
new InvalidReturnValueError(
  funcName: string,
  value: unknown,
  reason: string,
): InvalidReturnValueError;
```

Defined in: [packages/util-errors/src/exceptions/invalid-return-value-error.ts:27](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-errors/src/exceptions/invalid-return-value-error.ts#L27)

Creates an `InvalidReturnValueError`.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `funcName` | `string` | The name of the function returning the invalidity. |
| `value` | `unknown` | The actual invalid value returned. |
| `reason` | `string` | The reason for invalidity. |

#### Returns

`InvalidReturnValueError`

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
