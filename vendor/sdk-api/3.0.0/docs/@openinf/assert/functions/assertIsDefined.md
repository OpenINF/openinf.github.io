[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/assert](../README.md) / assertIsDefined

# Function: assertIsDefined()

```ts
function assertIsDefined<T>(
  value: T,
  message?: string,
  stackCrawlMark?: AnyFunction,
): asserts value is NonNullable<T>;
```

Defined in: [packages/assert/src/assertions/assert-is-defined.ts:37](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/assert/src/assertions/assert-is-defined.ts#L37)

Asserts that `value` is neither `undefined` nor `null`.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> `T` |

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `T` | The value to check. |
| `message?` | `string` | An optional message to include in the thrown error. |
| `stackCrawlMark?` | [`AnyFunction`](../../util/type-aliases/AnyFunction.md) | The function to use as the top of the stack trace. |

## Returns

`asserts value is NonNullable<T>`

## Since

3.0.0

## Throws

if `value` is `undefined` or `null`.

## Example

```ts
import { assertIsDefined } from '@openinf/assert';

function first(items: string[]): string {
  const item = items[0];
  assertIsDefined(item, 'The list is empty.');
  return item; // narrowed to `string`
}

first(['a']); // ↪ 'a'

try {
  first([]);
} catch (error) {
  (error as Error).message; // ↪ 'The list is empty.'
}
```
