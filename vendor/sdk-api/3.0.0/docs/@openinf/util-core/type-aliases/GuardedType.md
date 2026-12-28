[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-core](../README.md) / GuardedType

# Type Alias: GuardedType\<TGuard *extends* (`value`: `any`) => `boolean`\>

```ts
type GuardedType<TGuard extends (value: any) => boolean> = TGuard extends (
  value: any,
) => value is infer T
  ? T
  : never;
```

Defined in: [packages/util-core/src/types.ts:90](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-core/src/types.ts#L90)

The type a guard narrows to, so that a guard can be the only place where a
type is written.

## Type Parameters

| Type Parameter | Description |
| ------ | ------ |
| <a id="type-parameter-tguard"></a> <code class="sdk-type">TGuard extends (value: any) => boolean</code> | The type of the guard. |

## Since

3.0.0

## Example

```ts
import {
  isArrayOf,
  isString,
  type GuardedType,
} from '@openinf/util-core';

const isTags = isArrayOf(isString);

type Tags = GuardedType<typeof isTags>; // string[]
```
