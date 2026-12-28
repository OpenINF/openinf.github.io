[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-core](../README.md) / optional

# Function: optional()

```ts
function optional<T>(guard: Guard<T>): Guard<T | undefined>;
```

Defined in: [packages/util-core/src/guards/optional.ts:28](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-core/src/guards/optional.ts#L28)

Creates a guard that tests if a value satisfies another one or is
`undefined`, as an argument or a property that may be left out does.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> `T` |

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `guard` | <code class="sdk-type">[Guard](../type-aliases/Guard.md)\<T\></code> | The guard for the value when there is one. |

## Returns

<code class="sdk-type">[Guard](../type-aliases/Guard.md)\<T \| undefined\></code>

A guard that also passes `undefined`.

## Since

3.0.0

## Example

```ts
import { isNumber, optional } from '@openinf/util-core';

const isOptionalNumber = optional(isNumber);

isOptionalNumber(1); // ↪ true

isOptionalNumber(undefined); // ↪ true

isOptionalNumber(null); // ↪ false
```
