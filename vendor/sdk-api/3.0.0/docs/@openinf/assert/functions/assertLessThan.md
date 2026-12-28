[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/assert](../README.md) / assertLessThan

# Function: assertLessThan()

```ts
function assertLessThan(
  a: number,
  b: number,
  msg?: string,
  stackCrawlMark?: AnyFunction,
): void;
```

Defined in: [packages/assert/src/assertions/assert-less-than.ts:32](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/assert/src/assertions/assert-less-than.ts#L32)

Asserts that `a` is strictly less than `b`.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | `number` | The actual value. |
| `b` | `number` | The value `a` must be less than. |
| `msg?` | `string` | An optional message to include in the thrown error. |
| `stackCrawlMark?` | [`AnyFunction`](../../util/type-aliases/AnyFunction.md) | The function to use as the top of the stack trace. |

## Returns

`void`

## Since

3.0.0

## Throws

if `a` is greater than or equal to `b`.

## Example

```ts
import { assertLessThan } from '@openinf/assert';

assertLessThan(1, 2); // passes

try {
  assertLessThan(2, 2, 'The index is out of range.');
} catch (error) {
  (error as Error).message; // ↪ 'Expected 2 < 2. The index is out of range.'
}
```
