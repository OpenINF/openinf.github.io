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

Defined in: [packages/util/src/validators/validate-function.ts:31](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util/src/validators/validate-function.ts#L31)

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
