[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / Equatable

# Interface: Equatable

Defined in: [packages/util-core/src/types.ts:98](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-core/src/types.ts#L98)

Interface for defining a type-specific method for determining equality.

## Since

3.0.0

## Methods

### equals()

```ts
equals(other: unknown): boolean;
```

Defined in: [packages/util-core/src/types.ts:104](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-core/src/types.ts#L104)

Check if this object is equal to another unknown value.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `other` | `unknown` | Another value to compare to. |

#### Returns

`boolean`

True if equal; else false if not equal.
