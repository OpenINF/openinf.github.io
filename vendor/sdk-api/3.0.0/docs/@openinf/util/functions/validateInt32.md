[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util](../README.md) / validateInt32

# Function: validateInt32()

```ts
function validateInt32(
  value: unknown,
  argName: string,
  min?: number,
  max?: number,
): asserts value is Int32;
```

Defined in: [packages/util/src/validators/validate-int32.ts:35](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util/src/validators/validate-int32.ts#L35)

Asserts that `value` is a signed 32-bit integer between `min` and `max`.

## Parameters

| Parameter | Type | Default value | Description |
| ------ | ------ | ------ | ------ |
| `value` | `unknown` | - | The argument to check. |
| `argName` | `string` | - | The argument's name, used in the error message. |
| `min?` | `number` | `-2147483648` | The smallest value accepted, by default the int32 minimum. |
| `max?` | `number` | `2147483647` | The largest value accepted, by default the int32 maximum. |

## Returns

`asserts value is Int32`

## Since

3.0.0

## Throws

if `value` is not a number.

## Throws

if it is not an integer, or is outside the range.

## Example

```ts
import { validateInt32 } from '@openinf/util';

validateInt32(-1, 'offset'); // passes

try {
  validateInt32(2 ** 31, 'offset');
} catch (error) {
  (error as { code?: string }).code; // ↪ 'ERR_OUT_OF_RANGE'
}
```
