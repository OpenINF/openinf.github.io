[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-errors](../README.md) / InvalidReturnTypeError

# Class: InvalidReturnTypeError

Defined in: [packages/util-errors/src/exceptions/invalid-return-type-error.ts:18](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-errors/src/exceptions/invalid-return-type-error.ts#L18)

Thrown in case a function does not return an expected value type on
execution, such as when a function is expected to return a promise.

## Since

1.0.0

## Extends

- `NodeTypeError`

## Constructors

### Constructor

```ts
new InvalidReturnTypeError(
  funcName: string,
  expected: string | string[],
  value: unknown,
): InvalidReturnTypeError;
```

Defined in: [packages/util-errors/src/exceptions/invalid-return-type-error.ts:25](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-errors/src/exceptions/invalid-return-type-error.ts#L25)

Creates an `InvalidReturnTypeError`.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `funcName` | `string` | The name of the function returning the invalidity. |
| `expected` | <code class="sdk-type">string \| string[]</code> | The return type(s) expected. |
| `value` | `unknown` | The actual value of invalid type returned. |

#### Returns

`InvalidReturnTypeError`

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
