[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-errors](../README.md) / InvalidArgsNumberError

# Class: InvalidArgsNumberError

Defined in: [packages/util-errors/src/exceptions/invalid-args-number-error.ts:16](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-errors/src/exceptions/invalid-args-number-error.ts#L16)

Thrown in case the number of arguments passed to a function is invalid.

## Since

1.0.0

## Extends

- `NodeTypeError`

## Constructors

### Constructor

```ts
new InvalidArgsNumberError(
  funcName: string,
  expected: number,
  value: number,
): InvalidArgsNumberError;
```

Defined in: [packages/util-errors/src/exceptions/invalid-args-number-error.ts:23](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-errors/src/exceptions/invalid-args-number-error.ts#L23)

Creates an `InvalidArgsNumberError`.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `funcName` | `string` | The name of the function in question. |
| `expected` | `number` | The number of arguments expected to be passed. |
| `value` | `number` | The actual number of arguments passed. |

#### Returns

`InvalidArgsNumberError`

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
