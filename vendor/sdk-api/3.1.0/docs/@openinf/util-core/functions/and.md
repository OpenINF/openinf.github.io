[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-core](../README.md) / and

# Function: and()

## Call Signature

```ts
function and<T extends readonly unknown[]>(
  ...guards: { [K in string | number | symbol]: Guard<T[K]> }
): Guard<Intersection<T>>;
```

Defined in: [packages/util-core/src/guards/and.ts:38](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-core/src/guards/and.ts#L38)

Combines guards into a guard that tests if a value satisfies every one of
them.

### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> <code class="sdk-type">T extends readonly unknown[]</code> |

### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| ...`guards` | \{ \[K in string \| number \| symbol\]: Guard\<T\[K\]\> \} | The guards to combine, however many there are. |

### Returns

<code class="sdk-type">[Guard](../type-aliases/Guard.md)\<Intersection\<T\>\></code>

A guard that tests if a value satisfies all of `guards`.

### Since

3.0.0

### Example

```ts
import { and, isNumber } from '@openinf/util-core';
import { isPositive } from '@openinf/util-number';

const isPositiveNumber = and(isNumber, isPositive);

isPositiveNumber(1); // ↪ true

isPositiveNumber(-1); // ↪ false
```

## Call Signature

```ts
function and(...validators: Validator[]): Validator;
```

Defined in: [packages/util-core/src/guards/and.ts:48](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-core/src/guards/and.ts#L48)

Combines checks, of which at least one does not narrow the type of its
argument. Neither does the result, since a value that fails it may still be
of the types that the others are for.

### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| ...`validators` | [`Validator`](../type-aliases/Validator.md)[] | The checks to combine, however many there are. |

### Returns

[`Validator`](../type-aliases/Validator.md)

A check for all of `validators`.
