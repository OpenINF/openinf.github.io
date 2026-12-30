[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / assertIsNamed

# Function: assertIsNamed()

```ts
function assertIsNamed(
  value: unknown,
  message?: string,
): asserts value is Named;
```

Defined in: [packages/util-object/src/assertions/assert-is-named.ts:26](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/assertions/assert-is-named.ts#L26)

Asserts that `value` has a `name` property of type `string`.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to check. |
| `message?` | `string` | An optional message to use in the thrown error. |

## Returns

`asserts value is Named`

## Since

3.0.0

## Throws

if `value` is not named.

## Example

```ts
import { assertIsNamed } from '@openinf/util-object';

function label(value: unknown): string {
  assertIsNamed(value, 'Expected a named value');
  return value.name; // narrowed: `value` has a string `name`
}

label({ name: 'Parser' }); // ↪ 'Parser'
```
