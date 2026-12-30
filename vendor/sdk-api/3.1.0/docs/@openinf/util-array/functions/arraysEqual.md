[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-array](../README.md) / arraysEqual

# Function: arraysEqual()

```ts
function arraysEqual<T>(
  a: readonly T[],
  b: readonly T[],
  equalityComparer?: EqualityComparer<T>,
): boolean;
```

Defined in: [packages/util-array/src/helpers/arrays-equal.ts:32](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-array/src/helpers/arrays-equal.ts#L32)

Detects whether two arrays have the same length, holes at the same
indices, and equal elements everywhere else, as `equalityComparer` judges
equality.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> `T` |

## Parameters

| Parameter | Type | Default value | Description |
| ------ | ------ | ------ | ------ |
| `a` | readonly `T`[] | - | The first array. |
| `b` | readonly `T`[] | - | The second array. |
| `equalityComparer?` | <code class="sdk-type">[EqualityComparer](../type-aliases/EqualityComparer.md)\<T\></code> | `equateValues` | Decides whether two elements are equal. Defaults to strict equality. |

## Returns

`boolean`

`true` if the arrays are equal; else, `false`.

## Since

3.0.0

## Example

```ts
import { arraysEqual } from '@openinf/util-array';

arraysEqual([1, 2], [1, 2]); // ↪ true
arraysEqual([1, 2], [2, 1]); // ↪ false
arraysEqual(['a'], ['A'], (x, y) => x.toLowerCase() === y.toLowerCase()); // ↪ true
```
