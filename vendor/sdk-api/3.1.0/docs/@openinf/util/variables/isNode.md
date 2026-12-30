[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util](../README.md) / isNode

# Variable: isNode

```ts
const isNode: boolean;
```

Defined in: [packages/util/src/helpers/is-node.ts:21](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util/src/helpers/is-node.ts#L21)

Whether the current runtime is Node.js, determined once at import time.

Guarded rather than reading `process.versions.node` directly, so that
bundling this package for a non-Node target yields `false` instead of a
`ReferenceError` for the missing `process` global.

## Since

3.0.0

## Example

```ts
import { isNode } from '@openinf/util';

if (isNode) {
  console.log(`Running on Node.js ${process.versions.node}`);
}
```
