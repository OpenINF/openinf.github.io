[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-core](../README.md) / isObjectLike

# Function: isObjectLike()

```ts
function isObjectLike(value: unknown): value is ObjectLike;
```

Defined in: [packages/util-core/src/guards/is-object-like.ts:35](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-core/src/guards/is-object-like.ts#L35)

Detects whether `value` is an object or function. A value is object-like if
it has a `typeof` result of "object" or "function" and is not `null`.
Because `null` unexpectedly has a `typeof` result of "object", its exclusion
is special-cased to avoid false-positives.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is ObjectLike`

`true` if `value` is an object; else, `false`.

## Since

3.0.0

## Example

```ts
import { isObjectLike } from '@openinf/util-core';

isObjectLike({}); // ↪ true

isObjectLike([1, 2, 3]); // ↪ true

isObjectLike(() => {}); // ↪ true

isObjectLike(null); // ↪ false
```
