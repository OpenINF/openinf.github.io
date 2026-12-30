[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-array](../README.md) / equateValues

# Function: equateValues()

```ts
function equateValues<T>(a: T, b: T): boolean;
```

Defined in: [packages/util-array/src/guards/is-homogeneous-array.ts:23](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-array/src/guards/is-homogeneous-array.ts#L23)

Compares two values with strict equality (`===`).

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> `T` |

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | `T` | The first value. |
| `b` | `T` | The second value. |

## Returns

`boolean`

`true` if `a === b`; else, `false`.

## Since

3.0.0

## Example

```ts
import { equateValues } from '@openinf/util-array';

equateValues(1, 1); // ↪ true
equateValues({}, {}); // ↪ false
```
