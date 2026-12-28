[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-core](../README.md) / or

# Function: or()

## Call Signature

```ts
function or<T extends readonly unknown[]>(
  ...guards: { [K in string | number | symbol]: Guard<T[K]> }
): Guard<T[number]>;
```

Defined in: [packages/util-core/src/guards/or.ts:28](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-core/src/guards/or.ts#L28)

Combines guards into a guard that tests if a value satisfies at least one
of them.

### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> <code class="sdk-type">T extends readonly unknown[]</code> |

### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| ...`guards` | \{ \[K in string \| number \| symbol\]: Guard\<T\[K\]\> \} | The guards to combine, however many there are. |

### Returns

<code class="sdk-type">[Guard](../type-aliases/Guard.md)\<T\[number\]\></code>

A guard that tests if a value satisfies any of `guards`.

### Since

3.0.0

### Example

```ts
import { or, isNull, isUndefined } from '@openinf/util-core';

const isNullish = or(isNull, isUndefined);

isNullish(null); // ↪ true

isNullish(0); // ↪ false
```

## Call Signature

```ts
function or(...validators: Validator[]): Validator;
```

Defined in: [packages/util-core/src/guards/or.ts:38](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-core/src/guards/or.ts#L38)

Combines checks, of which at least one does not narrow the type of its
argument. Neither does the result, since a value that fails it may still be
of the types that the others are for.

### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| ...`validators` | [`Validator`](../type-aliases/Validator.md)[] | The checks to combine, however many there are. |

### Returns

[`Validator`](../type-aliases/Validator.md)

A check for any of `validators`.
