[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-core](../README.md) / hasInterface

# Function: hasInterface()

## Call Signature

```ts
function hasInterface<T extends object>(
  interfaceName: string,
  validators: InterfaceValidators<T> | (() => InterfaceValidators<T>),
): Guard<Required<T> & object>;
```

Defined in: [packages/util-core/src/guards/has-interface.ts:162](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-core/src/guards/has-interface.ts#L162)

Creates a guard that tests if a value implements a specified interface.
Every listed property must be present, including properties optional in `T`,
so the result narrows to `Required<T>`. Only a guard from [optional](optional.md)
lets a property be left out, which then reads as `undefined`. Only objects and
functions pass; primitive values with matching properties do not. Each
validator must prove the property's full type, including a method's arguments
and return type.

### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> <code class="sdk-type">T extends object</code> |

### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `interfaceName` | `string` | The interface name to report in the error message. |
| `validators` | <code class="sdk-type">\| [InterfaceValidators](../type-aliases/InterfaceValidators.md)\<T\> \| (() => [InterfaceValidators](../type-aliases/InterfaceValidators.md)\<T\>)</code> | The property validators (or function that returns them). |

### Returns

<code class="sdk-type">[Guard](../type-aliases/Guard.md)\<Required\<T\> & object\></code>

The guard.

### Since

3.0.0

### Example

```ts
import { hasInterface, isNumber, isString } from '@openinf/util-core';

interface Point {
  x: number;
  y: number;
}

const isPoint = hasInterface<Point>('Point', {
  x: isNumber,
  y: isNumber,
});

isPoint({ x: 0, y: 0 }); // ↪ true

isPoint({ x: 0 }); // ↪ false
```

## Call Signature

```ts
function hasInterface<T extends object>(
  interfaceName: string,
  validators:
    | InterfaceValidatorsWithOptional<T>
    | (() => InterfaceValidatorsWithOptional<T>),
): Guard<T>;
```

Defined in: [packages/util-core/src/guards/has-interface.ts:198](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-core/src/guards/has-interface.ts#L198)

Creates a guard that tests if a value implements a specified interface whose
optional properties may be left out. Each of those has a guard from
[optional](optional.md), and the result narrows to `T`. Where TypeScript's
`exactOptionalPropertyTypes` is on, the type of such a property has to include
`undefined`, as in the example, because [optional](optional.md) passes it.

### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t-1"></a> <code class="sdk-type">T extends object</code> |

### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `interfaceName` | `string` | The interface name to report in the error message. |
| `validators` | <code class="sdk-type">\| [InterfaceValidatorsWithOptional](../type-aliases/InterfaceValidatorsWithOptional.md)\<T\> \| (() => [InterfaceValidatorsWithOptional](../type-aliases/InterfaceValidatorsWithOptional.md)\<T\>)</code> | The property validators (or function that returns them). |

### Returns

<code class="sdk-type">[Guard](../type-aliases/Guard.md)\<T\></code>

The guard.

### Since

3.1.0

### Example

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

isUser({ name: 'Ada', nickname: null }); // ↪ false
```
