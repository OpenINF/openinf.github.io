[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-core](../README.md) / isArrayOf

# Function: isArrayOf()

```ts
function isArrayOf<T>(guard: Guard<T>): Guard<T[]>;
```

Defined in: [packages/util-core/src/guards/is-array-of.ts:27](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-core/src/guards/is-array-of.ts#L27)

Creates a guard that tests if a value is an array whose every element
satisfies another guard. An empty array passes, and a hole is checked as the
`undefined` it reads as.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> `T` |

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `guard` | <code class="sdk-type">[Guard](../type-aliases/Guard.md)\<T\></code> | The guard for each element. |

## Returns

<code class="sdk-type">[Guard](../type-aliases/Guard.md)\<T[]\></code>

The guard.

## Since

3.0.0

## Example

```ts
import { isArrayOf, isString } from '@openinf/util-core';

const isStringArray = isArrayOf(isString);

isStringArray(['a', 'b']); // ↪ true

isStringArray(['a', 1]); // ↪ false
```
