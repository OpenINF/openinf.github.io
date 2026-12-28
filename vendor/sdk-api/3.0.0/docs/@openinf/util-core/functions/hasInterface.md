[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-core](../README.md) / hasInterface

# Function: hasInterface()

```ts
function hasInterface<T extends object>(
  interfaceName: string,
  validators: InterfaceValidators<T> | (() => InterfaceValidators<T>),
): Guard<Required<T> & object>;
```

Defined in: [packages/util-core/src/guards/has-interface.ts:79](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-core/src/guards/has-interface.ts#L79)

Creates a guard that tests if a value implements a specified interface.
Every listed property must be present, including properties optional in `T`,
so the result narrows to `Required<T>`. Only objects and functions pass;
primitive values with matching properties do not. Each validator must prove
the property's full type, including a method's arguments and return type.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> <code class="sdk-type">T extends object</code> |

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `interfaceName` | `string` | The interface name to report in the error message. |
| `validators` | <code class="sdk-type">\| [InterfaceValidators](../type-aliases/InterfaceValidators.md)\<T\> \| (() => [InterfaceValidators](../type-aliases/InterfaceValidators.md)\<T\>)</code> | The property validators (or function that returns them). |

## Returns

<code class="sdk-type">[Guard](../type-aliases/Guard.md)\<Required\<T\> & object\></code>

The guard.

## Since

3.0.0

## Example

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
