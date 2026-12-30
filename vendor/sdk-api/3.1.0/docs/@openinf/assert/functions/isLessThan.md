[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/assert](../README.md) / isLessThan

# Function: isLessThan()

```ts
function isLessThan(expected: unknown): Validator;
```

Defined in: [packages/assert/src/guards/is-less-than.ts:29](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/assert/src/guards/is-less-than.ts#L29)

Creates a validator that tests if a value is less than `expected`. If the
value implements [Comparable](../../util/interfaces/Comparable.md), its `compareTo` method is used;
otherwise, strings, numbers, or bigints of the same type are compared. A
`compareTo` that throws answers `false`.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `expected` | `unknown` | The value to compare against. |

## Returns

[`Validator`](../../util/type-aliases/Validator.md)

The validator.

## Since

3.0.0

## Example

```ts
import { isLessThan } from '@openinf/assert';

const isLessThanOne = isLessThan(1);

isLessThanOne(0); // ↪ true

isLessThanOne(1); // ↪ false
```
