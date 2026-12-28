[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-errors](../README.md) / MissingArgsError

# Class: MissingArgsError

Defined in: [packages/util-errors/src/exceptions/missing-args-error.ts:22](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-errors/src/exceptions/missing-args-error.ts#L22)

Thrown in case a required argument of an API was not passed.

This is only used for strict compliance with the API specification (which in
some cases may accept `func(undefined)` but not `func()`). In most native
Node.js APIs, `func(undefined)` and `func()` are treated identically, and
`InvalidArgTypeError` may be used instead.

## Since

1.0.0

## See

[`ERR_MISSING_ARGS`](https://nodejs.org/api/errors.html#ERR_MISSING_ARGS) in the Node.js documentation

## Extends

- `NodeTypeError`

## Constructors

### Constructor

```ts
new MissingArgsError(
  ...args: (string | readonly string[])[]
): MissingArgsError;
```

Defined in: [packages/util-errors/src/exceptions/missing-args-error.ts:29](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-errors/src/exceptions/missing-args-error.ts#L29)

Creates a `MissingArgsError`.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| ...`args` | <code class="sdk-type">(string \| readonly string[])[]</code> | The names of the missing arguments. An array lists alternatives, any one of which would do, and reads as `"a" or "b"`. No name, and no array, may be empty. |

#### Returns

`MissingArgsError`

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
