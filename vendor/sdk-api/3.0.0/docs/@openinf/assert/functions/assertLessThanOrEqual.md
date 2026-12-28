[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/assert](../README.md) / assertLessThanOrEqual

# Function: assertLessThanOrEqual()

```ts
function assertLessThanOrEqual(
  a: number,
  b: number,
  stackCrawlMark?: AnyFunction,
): void;
```

Defined in: [packages/assert/src/assertions/assert-less-than-or-equal.ts:31](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/assert/src/assertions/assert-less-than-or-equal.ts#L31)

Asserts that `a` is less than or equal to `b`.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | `number` | The actual value. |
| `b` | `number` | The value `a` must be less than or equal to. |
| `stackCrawlMark?` | [`AnyFunction`](../../util/type-aliases/AnyFunction.md) | The function to use as the top of the stack trace. |

## Returns

`void`

## Since

3.0.0

## Throws

if `a` is greater than `b`.

## Example

```ts
import { assertLessThanOrEqual } from '@openinf/assert';

assertLessThanOrEqual(2, 2); // passes

try {
  assertLessThanOrEqual(3, 2);
} catch (error) {
  (error as Error).message; // ↪ 'Expected 3 <= 2'
}
```
