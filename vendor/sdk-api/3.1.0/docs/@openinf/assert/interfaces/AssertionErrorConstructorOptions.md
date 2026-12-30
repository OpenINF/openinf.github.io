[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/assert](../README.md) / AssertionErrorConstructorOptions

# Interface: AssertionErrorConstructorOptions

Defined in: [packages/assert/src/errors/assertion-error.ts:11](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/assert/src/errors/assertion-error.ts#L11)

Options accepted by the [AssertionError](../classes/AssertionError.md) constructor.

## Since

3.0.0

## Properties

### actual?

```ts
actual?: unknown;
```

Defined in: [packages/assert/src/errors/assertion-error.ts:15](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/assert/src/errors/assertion-error.ts#L15)

The value that was actually produced.

***

### expected?

```ts
expected?: unknown;
```

Defined in: [packages/assert/src/errors/assertion-error.ts:19](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/assert/src/errors/assertion-error.ts#L19)

The value that was expected.

***

### operator?

```ts
operator?: string;
```

Defined in: [packages/assert/src/errors/assertion-error.ts:24](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/assert/src/errors/assertion-error.ts#L24)

A description of the comparison that failed, e.g. `'=='` or
`'deepEqual'`.
