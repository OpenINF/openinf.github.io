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

Defined in: [packages/util-object/src/types.ts:431](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-object/src/types.ts#L431)

The names of the primitive types.

## Since

3.0.0

## Example

```ts
import { primitiveTypeNames } from '@openinf/util-object';

primitiveTypeNames.includes('symbol'); // ↪ true
```
