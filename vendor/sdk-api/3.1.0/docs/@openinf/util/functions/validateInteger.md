[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util](../README.md) / validateInteger

# Function: validateInteger()

```ts
function validateInteger(
  value: unknown,
  argName: string,
  min?: number,
  max?: number,
): asserts value is Integer;
```

Defined in: [packages/util/src/validators/validate-integer.ts:36](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util/src/validators/validate-integer.ts#L36)

Asserts that `value` is an integer between `min` and `max`, which default to
the safe integer range.

## Parameters

| Parameter | Type | Default value | Description |
| ------ | ------ | ------ | ------ |
| `value` | `unknown` | - | The argument to check. |
| `argName` | `string` | - | The argument's name, used in the error message. |
| `min?` | `number` | `Number.MIN_SAFE_INTEGER` | The smallest value accepted. |
| `max?` | `number` | `Number.MAX_SAFE_INTEGER` | The largest value accepted. |

## Returns

`asserts value is Integer`

## Since

3.0.0

## Throws

if `value` is not a number.

## Throws

if it is not an integer, or is outside the range.

## Example

```ts
import { validateInteger } from '@openinf/util';

validateInteger(8, 'port', 1, 65535); // passes

try {
  validateInteger(70000, 'port', 1, 65535);
} catch (error) {
  (error as { code?: string }).code; // ↪ 'ERR_OUT_OF_RANGE'
}
```
