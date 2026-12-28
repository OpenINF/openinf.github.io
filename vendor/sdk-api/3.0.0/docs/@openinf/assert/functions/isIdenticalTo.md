[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/assert](../README.md) / isIdenticalTo

# Function: isIdenticalTo()

```ts
function isIdenticalTo(expected: unknown): Validator;
```

Defined in: [packages/assert/src/guards/is-identical-to.ts:30](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/assert/src/guards/is-identical-to.ts#L30)

Creates a validator that tests if a value is identical to `expected`, using
[`SameValueZero`](https://mdn.io/Equality_comparisons_and_sameness#same-value-zero_equality)
comparison. Unlike [isEqualTo](isEqualTo.md), this never delegates to an
`Equatable`'s `equals` method.
A different value can have the same type, so this does not narrow either
branch to or away from the expected value's type.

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
import { isIdenticalTo } from '@openinf/assert';

const isIdenticalToFoo = isIdenticalTo('foo');

isIdenticalToFoo('foo'); // ↪ true

isIdenticalToFoo(NaN); // ↪ false
```
