[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util](../README.md) / validateArray

# Function: validateArray()

```ts
function validateArray(
  value: unknown,
  argName: string,
  minLength?: number,
): asserts value is unknown[];
```

Defined in: [packages/util/src/validators/validate-array.ts:37](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util/src/validators/validate-array.ts#L37)

Asserts that `value` is an array holding at least `minLength` elements.

## Parameters

| Parameter | Type | Default value | Description |
| ------ | ------ | ------ | ------ |
| `value` | `unknown` | - | The argument to check. |
| `argName` | `string` | - | The argument's name, used in the error message. |
| `minLength?` | `number` | `0` | The fewest elements the array may hold, none by default. |

## Returns

`asserts value is unknown[]`

## Since

3.0.0

## Throws

if `value` is not an array.

## Throws

if it holds fewer than `minLength` elements.

## Example

```ts
import { validateArray } from '@openinf/util';

validateArray([1, 2], 'items', 1); // passes

try {
  validateArray([], 'items', 1);
} catch (error) {
  (error as { code?: string }).code; // ↪ 'ERR_INVALID_ARG_VALUE'
}
```
