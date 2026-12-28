[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-array](../README.md) / spliceOne

# Function: spliceOne()

```ts
function spliceOne<T>(list: T[], index: number): void;
```

Defined in: [packages/util-array/src/helpers/splice-one.ts:21](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-array/src/helpers/splice-one.ts#L21)

Removes a single element from `list` at `index`, in place.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> `T` |

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `list` | `T`[] | The array to remove the element from. |
| `index` | `number` | The index of the element to remove. |

## Returns

`void`

## Since

3.0.0

## Throws

If `index` is not an integer within `list`.

## Example

```ts
import { spliceOne } from '@openinf/util-array';

const queue = ['a', 'b', 'c'];
spliceOne(queue, 1);

queue; // ↪ ['a', 'c']
```
