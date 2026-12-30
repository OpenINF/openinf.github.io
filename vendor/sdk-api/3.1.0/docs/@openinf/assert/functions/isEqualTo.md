[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/assert](../README.md) / isEqualTo

# Function: isEqualTo()

```ts
function isEqualTo(expected: unknown): Validator;
```

Defined in: [packages/assert/src/guards/is-equal-to.ts:31](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/assert/src/guards/is-equal-to.ts#L31)

Creates a validator that tests if a value is equal to `expected`. If
`expected` implements [Equatable](../../util/interfaces/Equatable.md), its `equals` method is used;
otherwise, values are compared with `===`. An `equals` that throws, as a
`Buffer`'s does when it is given a string, answers `false`.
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
