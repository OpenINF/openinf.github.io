[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-array](../README.md) / copyArray

# Function: copyArray()

```ts
function copyArray<T>(array: readonly T[], inherited?: boolean): T[];
```

Defined in: [packages/util-array/src/helpers/copy-array.ts:32](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-array/src/helpers/copy-array.ts#L32)

Recursively copies the elements of an array, deep-copying any nested
arrays and plain objects encountered along the way. Non-plain objects
(e.g. class instances, `Date`, `Map`) are copied by reference.

A cycle is preserved rather than followed, and an object reached by more
than one path is copied once, so the copy has the shape of the original.
A plain object's `__proto__`, `constructor` and `prototype` keys are left
out of its copy, so the copy cannot carry them to code that assigns them.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> `T` |

## Parameters

| Parameter | Type | Default value | Description |
| ------ | ------ | ------ | ------ |
| `array` | readonly `T`[] | - | The array to copy. |
| `inherited?` | `boolean` | `false` | Whether to also copy a plain object's inherited enumerable properties, not just its own. |

## Returns

`T`[]

A new array with the same (deep-copied) elements as `array`.

## Since

3.0.0

## Example

```ts
import { copyArray } from '@openinf/util-array';

const rows = [{ id: 1 }, [2, 3]];
const copy = copyArray(rows);

copy[0] === rows[0]; // ↪ false
copy[1]; // ↪ [2, 3]
```
