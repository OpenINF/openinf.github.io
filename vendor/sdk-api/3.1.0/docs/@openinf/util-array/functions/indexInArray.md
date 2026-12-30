[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-array](../README.md) / indexInArray

# Function: indexInArray()

```ts
function indexInArray(
  elem: unknown,
  arr: readonly unknown[] | null | undefined,
  i: number,
): number;
```

Defined in: [packages/util-array/src/helpers/index-in-array.ts:23](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-array/src/helpers/index-in-array.ts#L23)

Finds the index of `elem` in `arr`, searching from index `i`.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `elem` | `unknown` | The element to search for. |
| `arr` | <code class="sdk-type">readonly unknown[] \| null \| undefined</code> | The array to search. |
| `i` | `number` | The index to start searching from. |

## Returns

`number`

The index of `elem`, or `-1` if it is absent or `arr` is nullish.

## Since

3.0.0

## Example

```ts
import { indexInArray } from '@openinf/util-array';

indexInArray('b', ['a', 'b', 'c'], 0); // ↪ 1
indexInArray('a', ['a', 'b', 'a'], 1); // ↪ 2
indexInArray('a', null, 0); // ↪ -1
```
