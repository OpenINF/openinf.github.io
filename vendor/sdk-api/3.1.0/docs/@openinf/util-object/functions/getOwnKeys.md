[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / getOwnKeys

# Function: getOwnKeys()

## Call Signature

```ts
function getOwnKeys<T>(map: MapLike<T>): string[];
```

Defined in: [packages/util-object/src/helpers/get-own-keys.ts:25](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/helpers/get-own-keys.ts#L25)

Gets the owned, enumerable property keys of a map-like.

### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> `T` |

### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `map` | <code class="sdk-type">[MapLike](../interfaces/MapLike.md)\<T\></code> | A map-like object to query. |

### Returns

`string`[]

A list of keys.

### Since

3.0.0

### Example

```ts
import { getOwnKeys } from '@openinf/util-object';

const child = Object.assign(Object.create({ inherited: 1 }), { own: 2 });

getOwnKeys(child); // ↪ ['own']
```

## Call Signature

```ts
function getOwnKeys(map: _StringKeyed): string[];
```

Defined in: [packages/util-object/src/helpers/get-own-keys.ts:26](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/helpers/get-own-keys.ts#L26)

Gets the owned, enumerable property keys of a map-like.

### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `map` | `_StringKeyed` | A map-like object to query. |

### Returns

`string`[]

A list of keys.

### Since

3.0.0

### Example

```ts
import { getOwnKeys } from '@openinf/util-object';

const child = Object.assign(Object.create({ inherited: 1 }), { own: 2 });

getOwnKeys(child); // ↪ ['own']
```
