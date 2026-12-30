[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-core](../README.md) / isObject

# Function: isObject()

```ts
function isObject(value: unknown): value is Record<string, unknown>;
```

Defined in: [packages/util-core/src/guards/is-object.ts:22](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-core/src/guards/is-object.ts#L22)

Detects whether `value` is strictly an `Object` **and** _not_ a `Function`
(even though functions are objects in JavaScript).

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is Record<string, unknown>`

`true` if `value` is an object; else, `false`.

## Since

3.0.0

## Example

```ts
import { isObject } from '@openinf/util-core';

isObject({}); // ↪ true

isObject(null); // ↪ false

isObject(() => {}); // ↪ false
```
