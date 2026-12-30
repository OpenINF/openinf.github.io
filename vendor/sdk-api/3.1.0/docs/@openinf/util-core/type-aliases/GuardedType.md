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

Defined in: [packages/util-core/src/types.ts:134](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-core/src/types.ts#L134)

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
