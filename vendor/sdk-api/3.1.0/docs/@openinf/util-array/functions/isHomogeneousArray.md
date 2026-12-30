[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-array](../README.md) / isHomogeneousArray

# Function: isHomogeneousArray()

```ts
function isHomogeneousArray<T>(
  array: readonly T[],
  comparer?: EqualityComparer<T>,
): boolean;
```

Defined in: [packages/util-array/src/guards/is-homogeneous-array.ts:46](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-array/src/guards/is-homogeneous-array.ts#L46)

Detects whether every element of `array` equals its first element, as
`comparer` judges equality.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> `T` |

## Parameters

| Parameter | Type | Default value | Description |
| ------ | ------ | ------ | ------ |
| `array` | readonly `T`[] | - | The array to inspect. |
| `comparer?` | <code class="sdk-type">[EqualityComparer](../type-aliases/EqualityComparer.md)\<T\></code> | `equateValues` | Decides whether two elements are equal. Defaults to `equateValues`. |

## Returns

`boolean`

`true` if every element equals the first, or if `array` has
fewer than two elements; else, `false`.

## Since

3.0.0

## Example

```ts
import { isHomogeneousArray } from '@openinf/util-array';

isHomogeneousArray([3, 3, 3]); // ↪ true
isHomogeneousArray([3, 4]); // ↪ false
isHomogeneousArray(['a', 'A'], (x, y) => x.toLowerCase() === y.toLowerCase()); // ↪ true
```
