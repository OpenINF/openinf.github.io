[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / HasExpectation

# Interface: HasExpectation

Defined in: [packages/util-core/src/types.ts:47](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-core/src/types.ts#L47)

An object that has an optional expectation string.

## Since

3.0.0

## Properties

### expectation?

```ts
expectation?: string | (() => string);
```

Defined in: [packages/util-core/src/types.ts:51](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-core/src/types.ts#L51)

An expectation string to use for error messages in assertions.
