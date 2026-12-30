[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-core](../README.md) / optional

# Function: optional()

```ts
function optional<T>(guard: Guard<T>): OptionalGuard<T>;
```

Defined in: [packages/util-core/src/guards/optional.ts:46](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-core/src/guards/optional.ts#L46)

Creates a guard that tests if a value satisfies another one or is
`undefined`. As the guard of a property, it also lets the object leave the
property out.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> `T` |

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `guard` | <code class="sdk-type">[Guard](../type-aliases/Guard.md)\<T\></code> | The guard for the value when there is one. |

## Returns

<code class="sdk-type">[OptionalGuard](../interfaces/OptionalGuard.md)\<T\></code>

A guard that also passes `undefined`.

## Since

3.0.0

## Examples

```ts
import { isNumber, optional } from '@openinf/util-core';

const isOptionalNumber = optional(isNumber);

isOptionalNumber(1); // ↪ true

isOptionalNumber(undefined); // ↪ true

isOptionalNumber(null); // ↪ false
```

Letting an object leave a property out:
```ts
import { hasInterface, isString, optional } from '@openinf/util-core';

interface User {
  name: string;
  nickname?: string | undefined;
}

const isUser = hasInterface<User>('User', {
  name: isString,
  nickname: optional(isString),
});

isUser({ name: 'Ada' }); // ↪ true
```
