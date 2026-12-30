[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util](../README.md) / validateUint32

# Function: validateUint32()

```ts
function validateUint32(
  value: unknown,
  argName: string,
  positive?: boolean,
): asserts value is Uint32;
```

Defined in: [packages/util/src/validators/validate-uint32.ts:35](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util/src/validators/validate-uint32.ts#L35)

Asserts that `value` is an unsigned 32-bit integer.

## Parameters

| Parameter | Type | Default value | Description |
| ------ | ------ | ------ | ------ |
| `value` | `unknown` | - | The argument to check. |
| `argName` | `string` | - | The argument's name, used in the error message. |
| `positive?` | `boolean` | `false` | Whether zero is refused as well. It is accepted by default. |

## Returns

`asserts value is Uint32`

## Since

3.0.0

## Throws

if `value` is not a number.

## Throws

if it is not an integer, is outside the uint32
range, or is zero when `positive` is set.

## Example

```ts
import { validateUint32 } from '@openinf/util';

validateUint32(1, 'fd', true); // passes

try {
  validateUint32(0, 'fd', true);
} catch (error) {
  (error as { code?: string }).code; // ↪ 'ERR_OUT_OF_RANGE'
}
```
