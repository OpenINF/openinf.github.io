[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / clone

# Function: clone()

```ts
function clone<T extends object>(object: T): T;
```

Defined in: [packages/util-object/src/helpers/clone.ts:26](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-object/src/helpers/clone.ts#L26)

Shallowly clones an object's own enumerable string-keyed properties into a
plain object. The keys `__proto__`, `constructor` and `prototype` are
skipped, since writing them could reach a prototype.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> <code class="sdk-type">T extends object</code> |

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `object` | `T` | The object to clone. |

## Returns

`T`

The clone.

## Since

3.0.0

## Example

```ts
import { clone } from '@openinf/util-object';

const settings = { theme: 'dark', size: 12 };
const copy = clone(settings);

copy === settings; // ↪ false
copy.theme; // ↪ 'dark'
```
