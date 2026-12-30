[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / isNonEmptyObject

# Function: isNonEmptyObject()

```ts
function isNonEmptyObject(value: unknown): value is NonEmptyObject;
```

Defined in: [packages/util-object/src/guards/is-non-empty-object.ts:35](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/guards/is-non-empty-object.ts#L35)

Detects whether `value` is an object that has an enumerable property, its own
or inherited: an object that is not empty, as
[isEmptyObject](isEmptyObject.md) tells.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is NonEmptyObject`

`true` if `value` is a non-empty object; else, `false`.

## Since

3.0.0

## Example

```ts
import { isNonEmptyObject } from '@openinf/util-object';

isNonEmptyObject({ a: 1 }); // ↪ true

isNonEmptyObject({}); // ↪ false

isNonEmptyObject(null); // ↪ false
```
