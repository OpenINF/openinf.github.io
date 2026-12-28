[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / hasOwn

# Function: hasOwn()

```ts
function hasOwn<T extends object, P extends PropertyKey>(
  obj: T,
  key: P,
): obj is T & Record<P, unknown>;
```

Defined in: [packages/util-object/src/guards/has-own.ts:29](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-object/src/guards/has-own.ts#L29)

Detects whether `obj` has `key` as its own property (as opposed to having
inherited it).

Narrows `obj` on success, so the property can be read afterward without a
cast. `obj` is accepted as any `object`, matching `Object.hasOwn`: typing it
as `Record<P, unknown>` would require the caller to already have a value
known to carry the very property being tested for, which is the question
this answers.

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

`true` iff `key` is an own property of `obj`; else, `false`.

## Since

1.0.0

## Example

```ts
import { hasOwn } from '@openinf/util-object';

const value: object = JSON.parse('{ "id": 1 }');

if (hasOwn(value, 'id')) {
  value.id; // narrowed, no cast needed
}
```
