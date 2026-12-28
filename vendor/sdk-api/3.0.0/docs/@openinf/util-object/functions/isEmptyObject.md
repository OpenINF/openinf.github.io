[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / isEmptyObject

# Function: isEmptyObject()

```ts
function isEmptyObject(value: unknown): boolean;
```

Defined in: [packages/util-object/src/guards/is-empty-object.ts:25](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-object/src/guards/is-empty-object.ts#L25)

Detects whether `value` is an object with no enumerable properties, its own or
inherited.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`boolean`

`true` if `value` is an object, and a `for...in` loop over it visits
no property; else, `false`.

## Since

3.0.0

## Example

```ts
import { isEmptyObject } from '@openinf/util-object';

isEmptyObject({}); // ↪ true
isEmptyObject({ a: 1 }); // ↪ false
isEmptyObject(null); // ↪ false
```
