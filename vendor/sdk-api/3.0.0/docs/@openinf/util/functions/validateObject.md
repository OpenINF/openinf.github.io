[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util](../README.md) / validateObject

# Function: validateObject()

```ts
function validateObject<D extends ConformanceDescriptor = {}>(
  value: unknown,
  argName: string,
  descriptor?: D,
): asserts value is object | NullIfAllowed<D>;
```

Defined in: [packages/util/src/validators/validate-object.ts:61](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util/src/validators/validate-object.ts#L61)

Asserts that `value` is an object, with `null`, arrays and functions each
refused unless the descriptor allows them.

## Type Parameters

| Type Parameter | Default type |
| ------ | ------ |
| <a id="type-parameter-d"></a> <code class="sdk-type">D extends [ConformanceDescriptor](../interfaces/ConformanceDescriptor.md)</code> | `object` |

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The argument to check. |
| `argName` | `string` | The argument's name, used in the error message. |
| `descriptor?` | `D` | Which of the borderline cases to accept, none by default. |

## Returns

asserts value is object \| NullIfAllowed\<D\>

## Since

3.0.0

## Throws

if `value` is not an object the descriptor
allows.

## Example

```ts
import { validateObject } from '@openinf/util';

validateObject({}, 'options'); // passes
validateObject([], 'options', { allowArray: true }); // passes

try {
  validateObject([], 'options');
} catch (error) {
  (error as { code?: string }).code; // ↪ 'ERR_INVALID_ARG_TYPE'
}
```
