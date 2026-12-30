[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / NonEmptyMap

# Type Alias: NonEmptyMap

```ts
type NonEmptyMap = Tagged<Map<unknown, unknown>, '__NonEmptyMap__'>;
```

Defined in: [packages/util-types/src/guards/is-non-empty-map.ts:16](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-types/src/guards/is-non-empty-map.ts#L16)

A `Map` with at least one entry.

## Since

3.0.0
