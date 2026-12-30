[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-number](../README.md) / isBigIntObject

# Function: isBigIntObject()

```ts
function isBigIntObject(value: unknown): value is object & BigInt;
```

Defined in: [packages/util-number/src/guards/is-big-int-object.ts:25](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-number/src/guards/is-big-int-object.ts#L25)

Detects whether `value` is classified as a
[`BigInt`](https://mdn.io/Global_Objects/BigInt) boxed primitive object.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is object & BigInt`

`true` if `value` is a `BigInt` object; else, `false`.

## Since

3.0.0

## Example

```ts
import { isBigIntObject } from '@openinf/util-number';

isBigIntObject(1n); // ↪ false

isBigIntObject(Object(1n)); // ↪ true
```
