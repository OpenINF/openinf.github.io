[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-array](../README.md) / grep

# Function: grep()

```ts
function grep<T>(
  elems: ArrayLike<T>,
  callback: (elem: T, index: number) => boolean,
  invert?: boolean,
): T[];
```

Defined in: [packages/util-array/src/helpers/grep.ts:23](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-array/src/helpers/grep.ts#L23)

Filters the elements of an array-like using a callback function.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> `T` |

## Parameters

| Parameter | Type | Default value | Description |
| ------ | ------ | ------ | ------ |
| `elems` | <code class="sdk-type">ArrayLike\<T\></code> | - | The elements to filter. |
| `callback` | <code class="sdk-type">(elem: T, index: number) => boolean</code> | - | The function to test each element with. |
| `invert?` | `boolean` | `false` | If `true`, keeps elements for which `callback` returns falsy instead of truthy. |

## Returns

`T`[]

The elements that were kept, in their original order.

## Since

3.0.0

## Example

```ts
import { grep } from '@openinf/util-array';

grep([1, 2, 3, 4], (n) => n % 2 === 0); // ↪ [2, 4]
grep([1, 2, 3, 4], (n) => n % 2 === 0, true); // ↪ [1, 3]
```
