[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / primitiveTypeNames

# Variable: primitiveTypeNames

```ts
const primitiveTypeNames: readonly [
  'null',
  'undefined',
  'string',
  'number',
  'bigint',
  'boolean',
  'symbol',
];
```

Defined in: [packages/util-object/src/types.ts:433](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/types.ts#L433)

The names of the primitive types.

## Since

3.0.0

## Example

```ts
import { primitiveTypeNames } from '@openinf/util-object';

primitiveTypeNames.includes('symbol'); // ↪ true
```
