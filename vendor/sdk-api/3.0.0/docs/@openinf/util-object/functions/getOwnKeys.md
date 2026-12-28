[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / getOwnKeys

# Function: getOwnKeys()

```ts
function getOwnKeys<T>(map: MapLike<T>): string[];
```

Defined in: [packages/util-object/src/helpers/get-own-keys.ts:24](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-object/src/helpers/get-own-keys.ts#L24)

Gets the owned, enumerable property keys of a map-like.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> `T` |

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `map` | <code class="sdk-type">[MapLike](../interfaces/MapLike.md)\<T\></code> | A map-like object to query. |

## Returns

`string`[]

A list of keys.

## Since

3.0.0

## Example

```ts
import { getOwnKeys } from '@openinf/util-object';

const child = Object.assign(Object.create({ inherited: 1 }), { own: 2 });

getOwnKeys(child); // ↪ ['own']
```
