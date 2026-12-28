[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / isTypedArrayName

# Function: isTypedArrayName()

```ts
function isTypedArrayName(
  name: unknown,
): name is
  | 'Int8Array'
  | 'Uint8Array'
  | 'Uint8ClampedArray'
  | 'Int16Array'
  | 'Uint16Array'
  | 'Int32Array'
  | 'Uint32Array'
  | 'Float32Array'
  | 'Float64Array'
  | 'BigInt64Array'
  | 'BigUint64Array'
  | 'Float16Array';
```

Defined in: [packages/util-object/src/types.ts:310](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-object/src/types.ts#L310)

Detects whether `name` is the name of a typed array constructor.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `name` | `unknown` | The value to identify. |

## Returns

name is "Int8Array" \| "Uint8Array" \| "Uint8ClampedArray" \| "Int16Array" \| "Uint16Array" \| "Int32Array" \| "Uint32Array" \| "Float32Array" \| "Float64Array" \| "BigInt64Array" \| "BigUint64Array" \| "Float16Array"

`true` if `name` is a typed array constructor name; else, `false`.

## Since

3.0.0

## Example

```ts
import { isTypedArrayName } from '@openinf/util-object';

isTypedArrayName('Uint8Array'); // ↪ true
isTypedArrayName('Array'); // ↪ false
```
