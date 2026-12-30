[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / hasProperties

# Function: hasProperties()

```ts
function hasProperties<T extends PropertyValidators>(
  validators: T,
): Guard<ExtractProperties<T>>;
```

Defined in: [packages/util-object/src/guards/has-properties.ts:57](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/guards/has-properties.ts#L57)

Creates a guard that detects whether a value is an object with properties
matching the specified property validators. Every one of them must be present,
except one whose guard comes from `optional`, which reads as `undefined` when
it is missing.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> <code class="sdk-type">T extends [PropertyValidators](../interfaces/PropertyValidators.md)</code> |

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `validators` | `T` | The property validators. |

## Returns

<code class="sdk-type">[Guard](../../util/type-aliases/Guard.md)\<[ExtractProperties](../type-aliases/ExtractProperties.md)\<T\>\></code>

The guard.

## Since

3.0.0

## Example

```ts
import { hasProperties } from '@openinf/util-object';
import { isNumber, isString, optional } from '@openinf/util-core';

const isPoint = hasProperties({ x: isNumber, y: isNumber });

isPoint({ x: 1, y: 2 }); // ↪ true
isPoint({ x: 1, y: '2' }); // ↪ false
hasProperties({ name: isString })({ name: 'Ada', age: 36 }); // ↪ true
hasProperties({ name: optional(isString) })({ age: 36 }); // ↪ true
```
