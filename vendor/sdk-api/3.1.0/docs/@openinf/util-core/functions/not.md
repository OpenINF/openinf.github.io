[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-core](../README.md) / not

# Function: not()

## Call Signature

```ts
function not<T>(
  guard: ((value: unknown) => value is T) & HasExpectation,
): unknown extends T ? Validator : NegatedGuard<T>;
```

Defined in: [packages/util-core/src/guards/not.ts:70](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-core/src/guards/not.ts#L70)

Creates a guard that tests if a value fails another one.

It has no JSON Schema. The one of `guard` may let more through than `guard`
does, and turned around it would refuse what this guard accepts.

### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> `T` |

### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `guard` | <code class="sdk-type">((value: unknown) => value is T) & [HasExpectation](../interfaces/HasExpectation.md)</code> | The guard to turn around. |

### Returns

<code class="sdk-type">unknown extends T ? [Validator](../type-aliases/Validator.md) : [NegatedGuard](../type-aliases/NegatedGuard.md)\<T\></code>

A guard that passes whatever `guard` refuses.

### Since

3.0.0

### Example

```ts
import { not, isString } from '@openinf/util-core';

const mixed: (string | number)[] = ['a', 1, 'b', 2];
const numbers: number[] = mixed.filter(not(isString));

numbers; // ↪ [1, 2]
```

## Call Signature

```ts
function not(validator: Validator): Validator;
```

Defined in: [packages/util-core/src/guards/not.ts:73](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-core/src/guards/not.ts#L73)

Creates a guard that tests if a value fails another one.

It has no JSON Schema. The one of `guard` may let more through than `guard`
does, and turned around it would refuse what this guard accepts.

### Parameters

| Parameter | Type |
| ------ | ------ |
| `validator` | [`Validator`](../type-aliases/Validator.md) |

### Returns

[`Validator`](../type-aliases/Validator.md)

A guard that passes whatever `guard` refuses.

### Since

3.0.0

### Example

```ts
import { not, isString } from '@openinf/util-core';

const mixed: (string | number)[] = ['a', 1, 'b', 2];
const numbers: number[] = mixed.filter(not(isString));

numbers; // ↪ [1, 2]
```
