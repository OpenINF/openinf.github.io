[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / isPrimitiveTypeName

# Function: isPrimitiveTypeName()

```ts
function isPrimitiveTypeName(
  name: unknown,
): name is
  'string' | 'number' | 'bigint' | 'boolean' | 'symbol' | 'undefined' | 'null';
```

Defined in: [packages/util-object/src/types.ts:462](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-object/src/types.ts#L462)

Detects whether `name` is one of the `primitiveTypeNames`.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `name` | `unknown` | The value to identify. |

## Returns

name is "string" \| "number" \| "bigint" \| "boolean" \| "symbol" \| "undefined" \| "null"

`true` if `name` is a primitive type name; else, `false`.

## Since

3.0.0

## Example

```ts
import { isPrimitiveTypeName } from '@openinf/util-object';

isPrimitiveTypeName('bigint'); // ↪ true
isPrimitiveTypeName('object'); // ↪ false
```
