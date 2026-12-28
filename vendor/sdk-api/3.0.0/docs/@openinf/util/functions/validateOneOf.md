[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util](../README.md) / validateOneOf

# Function: validateOneOf()

```ts
function validateOneOf<T>(
  value: unknown,
  argName: string,
  oneOf: readonly T[],
): asserts value is T;
```

Defined in: [packages/util/src/validators/validate-one-of.ts:43](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util/src/validators/validate-one-of.ts#L43)

Asserts that `value` is one of the values in `oneOf`, compared with
`Array.prototype.includes`, which counts `NaN` as equal to itself.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> `T` |

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The argument to check. |
| `argName` | `string` | The argument's name, used in the error message. |
| `oneOf` | readonly `T`[] | The values accepted. |

## Returns

`asserts value is T`

## Since

3.0.0

## Throws

if `value` is none of them.

## Example

```ts
import { validateOneOf } from '@openinf/util';

validateOneOf('utf8', 'encoding', ['utf8', 'latin1']); // passes

try {
  validateOneOf('ascii', 'encoding', ['utf8', 'latin1']);
} catch (error) {
  (error as { code?: string }).code; // ↪ 'ERR_INVALID_ARG_VALUE'
}
```
