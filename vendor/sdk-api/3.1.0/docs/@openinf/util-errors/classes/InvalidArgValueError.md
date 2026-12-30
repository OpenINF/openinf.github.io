[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-errors](../README.md) / InvalidArgValueError

# Class: InvalidArgValueError

Defined in: [packages/util-errors/src/exceptions/invalid-arg-value-error.ts:18](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-errors/src/exceptions/invalid-arg-value-error.ts#L18)

Thrown in case an invalid or unsupported value was passed for a given
argument.

## Since

1.0.0

## Extends

- `NodeTypeError`

## Constructors

### Constructor

```ts
new InvalidArgValueError(
  argName: string,
  value: unknown,
  reason?: string,
): InvalidArgValueError;
```

Defined in: [packages/util-errors/src/exceptions/invalid-arg-value-error.ts:27](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-errors/src/exceptions/invalid-arg-value-error.ts#L27)

Thrown in case an invalid or unsupported value was passed for a given
argument.

#### Parameters

| Parameter | Type | Default value | Description |
| ------ | ------ | ------ | ------ |
| `argName` | `string` | - | The argument name. |
| `value` | `unknown` | - | The actual invalid argument value. |
| `reason?` | `string` | `'is invalid'` | The reason for invalidity. |

#### Returns

`InvalidArgValueError`

#### See

[`ERR_INVALID_ARG_VALUE`](https://nodejs.org/api/errors.html#ERR_INVALID_ARG_VALUE) in the Node.js documentation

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
