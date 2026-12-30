[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-array](../README.md) / contains

# Function: contains()

```ts
function contains<T>(
  array: readonly T[] | undefined,
  value: T,
  equalityComparer?: EqualityComparer<T>,
): boolean;
```

Defined in: [packages/util-array/src/helpers/contains.ts:33](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-array/src/helpers/contains.ts#L33)

Detects whether `array` holds an element equal to `value`, as
`equalityComparer` judges equality. An `undefined` array holds nothing.

A hole in a sparse array is read as `undefined`, so
`contains([, 1], undefined)` is `true`.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> `T` |

## Parameters

| Parameter | Type | Default value | Description |
| ------ | ------ | ------ | ------ |
| `array` | <code class="sdk-type">readonly T[] \| undefined</code> | - | The array to search. |
| `value` | `T` | - | The value to search for. |
| `equalityComparer?` | <code class="sdk-type">[EqualityComparer](../type-aliases/EqualityComparer.md)\<T\></code> | `equateValues` | Decides whether two elements are equal. Defaults to strict equality. |

## Returns

`boolean`

`true` if an equal element is found; else, `false`.

## Since

3.0.0

## Example

```ts
import { contains } from '@openinf/util-array';

contains(['x', 'y'], 'y'); // ↪ true
contains(undefined, 'y'); // ↪ false
```
