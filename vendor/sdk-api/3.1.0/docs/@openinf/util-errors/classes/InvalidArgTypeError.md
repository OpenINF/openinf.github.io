[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-errors](../README.md) / InvalidArgTypeError

# Class: InvalidArgTypeError

Defined in: [packages/util-errors/src/exceptions/invalid-arg-type-error.ts:18](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-errors/src/exceptions/invalid-arg-type-error.ts#L18)

Thrown in case an argument of the wrong type was passed for a given
argument.

## Since

1.0.0

## Extends

- `NodeTypeError`

## Constructors

### Constructor

```ts
new InvalidArgTypeError(
  argName: string,
  expected: string | readonly string[],
  value: unknown,
): InvalidArgTypeError;
```

Defined in: [packages/util-errors/src/exceptions/invalid-arg-type-error.ts:26](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-errors/src/exceptions/invalid-arg-type-error.ts#L26)

Thrown in case an argument of the wrong type was passed for a given argument.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `argName` | `string` | The name of the argument of invalid type. |
| `expected` | <code class="sdk-type">string \| readonly string[]</code> | The argument type(s) expected. |
| `value` | `unknown` | The actual argument value of invalid type. |

#### Returns

`InvalidArgTypeError`

#### See

[`ERR_INVALID_ARG_TYPE`](https://nodejs.org/api/errors.html#ERR_INVALID_ARG_TYPE) in the Node.js documentation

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
