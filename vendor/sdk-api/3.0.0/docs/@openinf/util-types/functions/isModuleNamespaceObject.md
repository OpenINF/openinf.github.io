[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / isModuleNamespaceObject

# Function: isModuleNamespaceObject()

```ts
function isModuleNamespaceObject(value: unknown): boolean;
```

Defined in: [packages/util-types/src/guards/is-module-namespace-object.ts:28](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-types/src/guards/is-module-namespace-object.ts#L28)

Detects whether `value` is classified as a `Module` namespace object.
Where the host has `node:util`, this asks it, and the answer is certain.
Elsewhere, as in a browser, it is a tag-and-shape heuristic. That avoids
calling ordinary getters, but a carefully constructed object or proxy can
produce false positives, and a genuine one given another
`Symbol.toStringTag` is refused. Do not use it as a security boundary.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`boolean`

`true` if `value` is a `Module`; else, `false`.

## Since

2.0.0

## Example

```ts
import { isModuleNamespaceObject } from '@openinf/util-types';

import * as path from 'node:path';

isModuleNamespaceObject(path); // ↪ true

isModuleNamespaceObject({ ...path }); // ↪ false
```
