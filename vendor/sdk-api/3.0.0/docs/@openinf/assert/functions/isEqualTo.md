[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/assert](../README.md) / isEqualTo

# Function: isEqualTo()

```ts
function isEqualTo(expected: unknown): Validator;
```

Defined in: [packages/assert/src/guards/is-equal-to.ts:30](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/assert/src/guards/is-equal-to.ts#L30)

Creates a validator that tests if a value is equal to `expected`. If
`expected` implements [Equatable](../../util/interfaces/Equatable.md), its `equals` method is used;
otherwise, values are compared with `===`.
Equality does not establish a type: an `equals` method can accept another
type, and a different value can still have the expected value's type.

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
import { isEqualTo } from '@openinf/assert';

const isEqualToOne = isEqualTo(1);

isEqualToOne(1); // ↪ true

isEqualToOne(2); // ↪ false
```
