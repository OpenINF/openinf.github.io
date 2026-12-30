[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/assert](../README.md) / assertEqual

# Function: assertEqual()

```ts
function assertEqual<T>(
  a: T,
  b: T,
  msg?: string,
  msg2?: string,
  stackCrawlMark?: AnyFunction,
): void;
```

Defined in: [packages/assert/src/assertions/assert-equal.ts:34](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/assert/src/assertions/assert-equal.ts#L34)

Asserts that `a` is strictly equal (`===`) to `b`.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> `T` |

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | `T` | The actual value. |
| `b` | `T` | The expected value. |
| `msg?` | `string` | An optional message to include in the thrown error. |
| `msg2?` | `string` | An optional second message to append to `msg`. |
| `stackCrawlMark?` | [`AnyFunction`](../../util/type-aliases/AnyFunction.md) | The function to use as the top of the stack trace. |

## Returns

`void`

## Since

3.0.0

## Throws

if `a` is not strictly equal to `b`.

## Example

```ts
import { assertEqual } from '@openinf/assert';

assertEqual(2 + 2, 4); // passes

try {
  assertEqual(2 + 2, 5, 'Arithmetic is broken.');
} catch (error) {
  (error as Error).message; // ↪ 'Expected 4 === 5. Arithmetic is broken.'
}
```
