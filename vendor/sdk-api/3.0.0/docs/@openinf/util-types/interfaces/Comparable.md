[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / Comparable

# Interface: Comparable

Defined in: [packages/util-core/src/types.ts:112](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-core/src/types.ts#L112)

Interface for defining a type-specific method for relation.

## Since

3.0.0

## Methods

### compareTo()

```ts
compareTo(other: unknown): ComparisonResult;
```

Defined in: [packages/util-core/src/types.ts:118](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-core/src/types.ts#L118)

Compare this object to another unknown value.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `other` | `unknown` | Another value to compare to. |

#### Returns

[`ComparisonResult`](../type-aliases/ComparisonResult.md)

The result of the comparison.
