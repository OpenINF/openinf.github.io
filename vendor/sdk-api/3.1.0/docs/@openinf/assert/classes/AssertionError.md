[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/assert](../README.md) / AssertionError

# Class: AssertionError

Defined in: [packages/assert/src/errors/assertion-error.ts:34](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/assert/src/errors/assertion-error.ts#L34)

Indicates the failure of an assertion. Every assertion in this package
that fails throws an `AssertionError`, unless a message callback passed to
it throws first, in which case that error propagates unchanged.

## Since

3.0.0

## Extends

- `Error`

## Constructors

### Constructor

```ts
new AssertionError(
  message?: string,
  options?: AssertionErrorConstructorOptions,
): AssertionError;
```

Defined in: [packages/assert/src/errors/assertion-error.ts:46](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/assert/src/errors/assertion-error.ts#L46)

Creates an `AssertionError`.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `message?` | `string` | The error message. Defaults to a message generated from `options`. |
| `options?` | [`AssertionErrorConstructorOptions`](../interfaces/AssertionErrorConstructorOptions.md) | Options describing the failed comparison. |

#### Returns

`AssertionError`

#### Overrides

`Error.constructor`

## Properties

### actual

```ts
actual: unknown;
```

Defined in: [packages/assert/src/errors/assertion-error.ts:35](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/assert/src/errors/assertion-error.ts#L35)

***

### code

```ts
code: string = 'ERR_ASSERTION';
```

Defined in: [packages/assert/src/errors/assertion-error.ts:36](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/assert/src/errors/assertion-error.ts#L36)

***

### expected

```ts
expected: unknown;
```

Defined in: [packages/assert/src/errors/assertion-error.ts:37](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/assert/src/errors/assertion-error.ts#L37)

***

### operator?

```ts
operator?: string;
```

Defined in: [packages/assert/src/errors/assertion-error.ts:38](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/assert/src/errors/assertion-error.ts#L38)

## Methods

### toString()

```ts
toString(): string;
```

Defined in: [packages/assert/src/errors/assertion-error.ts:57](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/assert/src/errors/assertion-error.ts#L57)

Returns a string representation of an object.

#### Returns

`string`
