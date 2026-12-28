[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-core](../README.md) / isTupleOf

# Function: isTupleOf()

```ts
function isTupleOf<T extends readonly unknown[]>(
  ...guards: { [K in string | number | symbol]: Guard<T[K]> }
): Guard<T>;
```

Defined in: [packages/util-core/src/guards/is-tuple-of.ts:28](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-core/src/guards/is-tuple-of.ts#L28)

Creates a guard that tests if a value is an array with as many elements as
there are guards, each satisfying the guard in its place.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> <code class="sdk-type">T extends readonly unknown[]</code> |

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| ...`guards` | \{ \[K in string \| number \| symbol\]: Guard\<T\[K\]\> \} | A guard for each element. |

## Returns

<code class="sdk-type">[Guard](../type-aliases/Guard.md)\<T\></code>

The guard.

## Since

3.0.0

## Example

```ts
import { isNumber, isString, isTupleOf } from '@openinf/util-core';

const isEntry = isTupleOf(isString, isNumber);

isEntry(['a', 1]); // ↪ true

isEntry(['a']); // ↪ false

isEntry([1, 'a']); // ↪ false
```
