[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/assert](../README.md) / checkDefined

# Function: checkDefined()

```ts
function checkDefined<T>(
  value: T | null | undefined,
  message?: string,
  stackCrawlMark?: AnyFunction,
): T;
```

Defined in: [packages/assert/src/helpers/check-defined.ts:35](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/assert/src/helpers/check-defined.ts#L35)

Asserts that `value` is defined and returns it.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> `T` |

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | <code class="sdk-type">T \| null \| undefined</code> | The value to check. |
| `message?` | `string` | The message to use in the thrown error. |
| `stackCrawlMark?` | [`AnyFunction`](../../util/type-aliases/AnyFunction.md) | The function to use as the top of the stack trace. |

## Returns

`T`

`value`.

## Since

3.0.0

## Throws

if `value` is `undefined` or `null`.

## Example

```ts
import { checkDefined } from '@openinf/assert';

const env: Record<string, string | undefined> = { HOME: '/home/ada' };

checkDefined(env['HOME'], 'HOME is not set'); // ↪ '/home/ada'

try {
  checkDefined(env['SHELL'], 'SHELL is not set');
} catch (error) {
  (error as Error).message; // ↪ 'SHELL is not set'
}
```
