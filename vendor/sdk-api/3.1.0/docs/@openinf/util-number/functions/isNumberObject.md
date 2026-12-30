[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-number](../README.md) / isNumberObject

# Function: isNumberObject()

```ts
function isNumberObject(value: unknown): value is object & Number;
```

Defined in: [packages/util-number/src/guards/is-number-object.ts:25](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-number/src/guards/is-number-object.ts#L25)

Detects whether `value` is classified as a
[`Number`](https://mdn.io/Global_Objects/Number) boxed primitive object.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is object & Number`

`true` if `value` is a `Number` object; else, `false`.

## Since

3.0.0

## Example

```ts
import { isNumberObject } from '@openinf/util-number';

isNumberObject(3); // ↪ false

isNumberObject(Object(123)); // ↪ true
```
