[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-errors](../README.md) / UnhandledErrorError

# Class: UnhandledErrorError

Defined in: [packages/util-errors/src/exceptions/unhandled-error-error.ts:15](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-errors/src/exceptions/unhandled-error-error.ts#L15)

Thrown in case an unhandled error occurred (for instance, when an 'error'
event is emitted by an EventEmitter without an 'error' handler registered).

## Since

1.0.0

## See

[`ERR_UNHANDLED_ERROR`](https://nodejs.org/api/errors.html#ERR_UNHANDLED_ERROR) in the Node.js documentation

## Extends

- `NodeError`

## Constructors

### Constructor

```ts
new UnhandledErrorError(err?: string | undefined): UnhandledErrorError;
```

Defined in: [packages/util-errors/src/exceptions/unhandled-error-error.ts:19](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-errors/src/exceptions/unhandled-error-error.ts#L19)

#### Parameters

| Parameter | Type | Default value |
| ------ | ------ | ------ |
| `err?` | <code class="sdk-type">string \| undefined</code> | - |

#### Returns

`UnhandledErrorError`

#### Overrides

`NodeError.constructor`

## Properties

### code

```ts
code: string;
```

Defined in: [packages/util-errors/src/abstractions/node-error-abstraction.ts:65](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-errors/src/abstractions/node-error-abstraction.ts#L65)

#### Inherited from

`NodeError.code`

***

### name

```ts
name: string;
```

Defined in: [packages/util-errors/src/abstractions/node-error-abstraction.ts:66](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-errors/src/abstractions/node-error-abstraction.ts#L66)

#### Inherited from

`NodeError.name`

## Methods

### toString()

```ts
toString(): string;
```

Defined in: [packages/util-errors/src/abstractions/node-error-abstraction.ts:75](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-errors/src/abstractions/node-error-abstraction.ts#L75)

Returns a string representation of an object.

#### Returns

`string`

#### Inherited from

`NodeError.toString`
