[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/assert](../README.md) / isGreaterThanOrEqualTo

# Function: isGreaterThanOrEqualTo()

```ts
function isGreaterThanOrEqualTo(expected: unknown): Validator;
```

Defined in: [packages/assert/src/guards/is-greater-than-or-equal-to.ts:29](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/assert/src/guards/is-greater-than-or-equal-to.ts#L29)

Creates a validator that tests if a value is greater than or equal to
`expected`. If the value implements [Comparable](../../util/interfaces/Comparable.md), its `compareTo`
method is used; otherwise, strings, numbers, or bigints of the same type are
compared. A `compareTo` that throws answers `false`.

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
import { isGreaterThanOrEqualTo } from '@openinf/assert';

const isAtLeastOne = isGreaterThanOrEqualTo(1);

isAtLeastOne(1); // ↪ true

isAtLeastOne(0); // ↪ false
```
