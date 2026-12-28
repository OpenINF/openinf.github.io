[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / has

# Function: has()

```ts
function has<T extends object, P extends PropertyKey>(
  obj: T,
  key: P,
): obj is T & Record<P, unknown>;
```

Defined in: [packages/util-object/src/guards/has.ts:29](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-object/src/guards/has.ts#L29)

Detects whether `key` is a direct or inherited property of `obj`.

Narrows `obj` on success, so the property can be read afterward without a
cast.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> <code class="sdk-type">T extends object</code> |
| <a id="type-parameter-p"></a> <code class="sdk-type">P extends PropertyKey</code> |

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `obj` | `T` | The object to query. |
| `key` | `P` | A property name. |

## Returns

`obj is T & Record<P, unknown>`

`true` if `key` exists in `obj`; else, `false`.

## Since

3.0.0

## See

hasOwn

## Example

```ts
import { create, has } from '@openinf/util-object';

const obj = { 'a': { 'b': 2 } }
const other = create(obj)

has(obj, 'a') // ↪ true

has(other, 'a') // ↪ true, inherited from `obj`

has(other, 'b') // ↪ false
```
