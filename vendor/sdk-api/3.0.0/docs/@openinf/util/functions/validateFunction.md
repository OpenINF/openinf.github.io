[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util](../README.md) / validateFunction

# Function: validateFunction()

```ts
function validateFunction(
  value: unknown,
  argName: string,
): asserts value is AnyFunction;
```

Defined in: [packages/util/src/validators/validate-function.ts:31](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util/src/validators/validate-function.ts#L31)

Asserts that `value` is callable. Classes count, since they are functions.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The argument to check. |
| `argName` | `string` | The argument's name, used in the error message. |

## Returns

`asserts value is AnyFunction`

## Since

3.0.0

## Throws

if `value` is not a function.

## Example

```ts
import { validateFunction } from '@openinf/util';

validateFunction(() => {}, 'callback'); // passes

try {
  validateFunction('run', 'callback');
} catch (error) {
  (error as { code?: string }).code; // ↪ 'ERR_INVALID_ARG_TYPE'
}
```
