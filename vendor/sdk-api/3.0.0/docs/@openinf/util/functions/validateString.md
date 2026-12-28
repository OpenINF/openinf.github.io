[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util](../README.md) / validateString

# Function: validateString()

```ts
function validateString(
  value: unknown,
  argName: string,
): asserts value is string;
```

Defined in: [packages/util/src/validators/validate-string.ts:31](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util/src/validators/validate-string.ts#L31)

Asserts that `value` is a string primitive. A `String` object is refused.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The argument to check. |
| `argName` | `string` | The argument's name, used in the error message. |

## Returns

`asserts value is string`

## Since

3.0.0

## Throws

if `value` is not a string.

## Example

```ts
import { validateString } from '@openinf/util';

validateString('utf8', 'encoding'); // passes

try {
  validateString(8, 'encoding');
} catch (error) {
  (error as { code?: string }).code; // ↪ 'ERR_INVALID_ARG_TYPE'
}
```
