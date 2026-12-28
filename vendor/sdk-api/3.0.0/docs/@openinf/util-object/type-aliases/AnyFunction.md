[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / AnyFunction

# Type Alias: AnyFunction

```ts
type AnyFunction = (...args: never[]) => void;
```

Defined in: [packages/util-core/src/types.ts:15](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-core/src/types.ts#L15)

Safer version of `Function` which should not be called.
Every callable function is assignable to this, but a class, which can only be
constructed, is not, and this is not assignable to every function.

## Parameters

| Parameter | Type |
| ------ | ------ |
| ...`args` | `never`[] |

## Returns

`void`

## Since

3.0.0
