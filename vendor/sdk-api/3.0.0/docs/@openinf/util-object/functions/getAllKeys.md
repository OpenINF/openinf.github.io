[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / getAllKeys

# Function: getAllKeys()

```ts
function getAllKeys(obj: Record<string, unknown>): string[];
```

Defined in: [packages/util-object/src/helpers/get-all-keys.ts:26](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-object/src/helpers/get-all-keys.ts#L26)

Returns the names of every string-keyed property of an object, its own and
those it inherits, enumerable or not, each named once. The walk goes up the
whole prototype chain, so for an ordinary object the names
`Object.prototype` defines, such as `constructor` and `toString`, are
included.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `obj` | <code class="sdk-type">Record\<string, unknown\></code> | An object from which to get keys. |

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
