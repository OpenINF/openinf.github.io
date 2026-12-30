[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-errors](../README.md) / OutOfRangeError

# Class: OutOfRangeError

Defined in: [packages/util-errors/src/exceptions/out-of-range-error.ts:20](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-errors/src/exceptions/out-of-range-error.ts#L20)

Thrown in case a given value is out of the accepted range.

## Since

3.0.0

## See

[`ERR_OUT_OF_RANGE`](https://nodejs.org/api/errors.html#ERR_OUT_OF_RANGE) in the Node.js documentation

## Extends

- `NodeRangeError`

## Constructors

### Constructor

```ts
new OutOfRangeError(
  str: string,
  range: string,
  input: unknown,
  replaceDefaultBoolean?: boolean,
): OutOfRangeError;
```

Defined in: [packages/util-errors/src/exceptions/out-of-range-error.ts:30](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-errors/src/exceptions/out-of-range-error.ts#L30)

Creates an `OutOfRangeError`.

#### Parameters

| Parameter | Type | Default value | Description |
| ------ | ------ | ------ | ------ |
| `str` | `string` | - | The name of the value, or the whole opening sentence when `replaceDefaultBoolean` is set. |
| `range` | `string` | - | The accepted range, as in `'>= 0 && <= 255'`. |
| `input` | `unknown` | - | The value received. |
| `replaceDefaultBoolean?` | `boolean` | `false` | Whether `str` replaces the default opening, `The value of "name" is out of range.`, rather than naming the value. |

#### Returns

`OutOfRangeError`

#### Overrides

`NodeRangeError.constructor`

## Properties

### code

```ts
code: string;
```

Defined in: [packages/util-errors/src/abstractions/node-error-abstraction.ts:65](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-errors/src/abstractions/node-error-abstraction.ts#L65)

#### Inherited from

`NodeRangeError.code`

***

### name

```ts
name: string;
```

Defined in: [packages/util-errors/src/abstractions/node-error-abstraction.ts:66](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-errors/src/abstractions/node-error-abstraction.ts#L66)

#### Inherited from

`NodeRangeError.name`

## Methods

### toString()

```ts
toString(): string;
```

Defined in: [packages/util-errors/src/abstractions/node-range-error.ts:17](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-errors/src/abstractions/node-range-error.ts#L17)

#### Returns

`string`

#### Inherited from

`NodeRangeError.toString`
