[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/assert](../README.md) / isGreaterThanOrEqualTo

# Function: isGreaterThanOrEqualTo()

```ts
function isGreaterThanOrEqualTo(expected: unknown): Validator;
```

Defined in: [packages/assert/src/guards/is-greater-than-or-equal-to.ts:30](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/assert/src/guards/is-greater-than-or-equal-to.ts#L30)

Creates a validator that tests if a value is greater than or equal to
`expected`. If the value implements [Comparable](../../util/interfaces/Comparable.md), its `compareTo`
method is used; otherwise, strings, numbers, or bigints of the same type are
compared.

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
