[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / typedArrayTypeNames

# Variable: typedArrayTypeNames

```ts
const typedArrayTypeNames: readonly [
  'Int8Array',
  'Uint8Array',
  'Uint8ClampedArray',
  'Int16Array',
  'Uint16Array',
  'Int32Array',
  'Uint32Array',
  'BigInt64Array',
  'BigUint64Array',
  'Float16Array',
  'Float32Array',
  'Float64Array',
];
```

Defined in: [packages/util-object/src/types.ts:274](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/types.ts#L274)

The names of the typed array constructors, in the order of the TypedArray
constructors table in section 23.2 of the ECMAScript specification.

## Since

3.0.0

## Example

```ts
import { typedArrayTypeNames } from '@openinf/util-object';

typedArrayTypeNames[0]; // ↪ 'Int8Array'
typedArrayTypeNames.length; // ↪ 12
```
