[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-errors](../README.md) / MissingOptionError

# Class: MissingOptionError

Defined in: [packages/util-errors/src/exceptions/missing-option-error.ts:18](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-errors/src/exceptions/missing-option-error.ts#L18)

For APIs that accept options objects, some options might be mandatory. This
error is thrown if a required option is missing.

## Since

1.0.0

## See

[`ERR_MISSING_OPTION`](https://nodejs.org/api/errors.html#ERR_MISSING_OPTION) in the Node.js documentation

## Extends

- `NodeTypeError`

## Constructors

### Constructor

```ts
new MissingOptionError(optName: string): MissingOptionError;
```

Defined in: [packages/util-errors/src/exceptions/missing-option-error.ts:20](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-errors/src/exceptions/missing-option-error.ts#L20)

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `optName` | `string` | The name of the missing option. |

#### Returns

`MissingOptionError`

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
