[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / ComparisonResult

# Type Alias: ComparisonResult

```ts
type ComparisonResult = -1 | 0 | 1 | undefined;
```

Defined in: [packages/util-core/src/types.ts:130](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-core/src/types.ts#L130)

The result of an object comparison.
* `0` if the objects are equal.
* `-1` if the current instance is less than the other.
* `1` if the current instance is greater than the other.
* `undefined` if the objects are not comparable to each other.

## Since

3.0.0
