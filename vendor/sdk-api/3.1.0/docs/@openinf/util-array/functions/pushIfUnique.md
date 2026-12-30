[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-array](../README.md) / pushIfUnique

# Function: pushIfUnique()

```ts
function pushIfUnique<T>(
  array: T[],
  toAdd: T,
  equalityComparer?: EqualityComparer<T>,
): boolean;
```

Defined in: [packages/util-array/src/helpers/push-if-unique.ts:29](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-array/src/helpers/push-if-unique.ts#L29)

Pushes `toAdd` onto `array` unless an equal element is already there.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> `T` |

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `array` | `T`[] | The array to potentially push to. |
| `toAdd` | `T` | The value to potentially push. |
| `equalityComparer?` | <code class="sdk-type">[EqualityComparer](../type-aliases/EqualityComparer.md)\<T\></code> | Decides whether two elements are equal. Defaults to strict equality. |

## Returns

`boolean`

Whether the value was added.

## Since

3.0.0

## Example

```ts
import { pushIfUnique } from '@openinf/util-array';

const tags = ['a'];

pushIfUnique(tags, 'b'); // ↪ true
pushIfUnique(tags, 'a'); // ↪ false
tags; // ↪ ['a', 'b']
```
