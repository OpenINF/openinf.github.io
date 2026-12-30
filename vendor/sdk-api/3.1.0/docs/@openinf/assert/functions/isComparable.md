[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/assert](../README.md) / isComparable

# Function: isComparable()

```ts
function isComparable(value: unknown): value is Comparable;
```

Defined in: [packages/assert/src/guards/is-comparable.ts:23](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/assert/src/guards/is-comparable.ts#L23)

Detects whether `value` implements the [Comparable](../../util/interfaces/Comparable.md) interface, i.e.
has a `compareTo` method.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is Comparable`

`true` if `value` is Comparable; else, `false`.

## Since

3.0.0

## Example

```ts
import { isComparable } from '@openinf/assert';

isComparable({ compareTo: () => 0 }); // ↪ true

isComparable({}); // ↪ false
```
