[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util](../README.md) / validateNumber

# Function: validateNumber()

```ts
function validateNumber(
  value: unknown,
  argName: string,
): asserts value is number;
```

Defined in: [packages/util/src/validators/validate-number.ts:34](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util/src/validators/validate-number.ts#L34)

Asserts that `value` is a number primitive. A `Number` object is refused.

`NaN` passes, since it is a number; use `validateInt32` or `validateUint32`
where the value also has to be a usable integer.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The argument to check. |
| `argName` | `string` | The argument's name, used in the error message. |

## Returns

`asserts value is number`

## Since

3.0.0

## Throws

if `value` is not a number.

## Example

```ts
import { validateNumber } from '@openinf/util';

validateNumber(3.5, 'ratio'); // passes

try {
  validateNumber('3.5', 'ratio');
} catch (error) {
  (error as { code?: string }).code; // ↪ 'ERR_INVALID_ARG_TYPE'
}
```
