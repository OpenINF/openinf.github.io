[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / Equatable

# Interface: Equatable

Defined in: [packages/util-core/src/types.ts:142](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-core/src/types.ts#L142)

Interface for defining a type-specific method for determining equality.

## Since

3.0.0

## Methods

### equals()

```ts
equals(other: unknown): boolean;
```

Defined in: [packages/util-core/src/types.ts:148](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-core/src/types.ts#L148)

Check if this object is equal to another unknown value.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `other` | `unknown` | Another value to compare to. |

#### Returns

`boolean`

True if equal; else false if not equal.
