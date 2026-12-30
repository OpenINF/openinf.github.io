[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / Comparable

# Interface: Comparable

Defined in: [packages/util-core/src/types.ts:156](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-core/src/types.ts#L156)

Interface for defining a type-specific method for relation.

## Since

3.0.0

## Methods

### compareTo()

```ts
compareTo(other: unknown): ComparisonResult;
```

Defined in: [packages/util-core/src/types.ts:162](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-core/src/types.ts#L162)

Compare this object to another unknown value.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `other` | `unknown` | Another value to compare to. |

#### Returns

[`ComparisonResult`](../type-aliases/ComparisonResult.md)

The result of the comparison.
