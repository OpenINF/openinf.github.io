[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util](../README.md) / validateBoolean

# Function: validateBoolean()

```ts
function validateBoolean(
  value: unknown,
  argName: string,
): asserts value is boolean;
```

Defined in: [packages/util/src/validators/validate-boolean.ts:31](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util/src/validators/validate-boolean.ts#L31)

Asserts that `value` is a boolean primitive. A `Boolean` object is refused.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The argument to check. |
| `argName` | `string` | The argument's name, used in the error message. |

## Returns

`asserts value is boolean`

## Since

3.0.0

## Throws

if `value` is not a boolean.

## Example

```ts
import { validateBoolean } from '@openinf/util';

validateBoolean(true, 'verbose'); // passes

try {
  validateBoolean('yes', 'verbose');
} catch (error) {
  (error as { code?: string }).code; // ↪ 'ERR_INVALID_ARG_TYPE'
}
```
