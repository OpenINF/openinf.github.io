[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / getAllKeys

# Function: getAllKeys()

```ts
function getAllKeys(obj: object): string[];
```

Defined in: [packages/util-object/src/helpers/get-all-keys.ts:26](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/helpers/get-all-keys.ts#L26)

Returns the names of every string-keyed property of an object, its own and
those it inherits, enumerable or not, each named once. The walk goes up the
whole prototype chain, so for an ordinary object the names
`Object.prototype` defines, such as `constructor` and `toString`, are
included.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `obj` | `object` | An object from which to get keys. |

## Returns

`string`[]

The names, own ones first, then each prototype's in turn.

## Since

3.0.0

## Example

```ts
import { getAllKeys } from '@openinf/util-object';

const keys = getAllKeys({ id: 1 });

keys[0]; // ↪ 'id'
keys.includes('toString'); // ↪ true
```
