[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / isBoxedPrimitive

# Function: isBoxedPrimitive()

```ts
function isBoxedPrimitive(value: unknown): value is BoxedPrimitive;
```

Defined in: [packages/util-types/src/guards/is-boxed-primitive.ts:44](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-types/src/guards/is-boxed-primitive.ts#L44)

Detects whether `value` is a primitive wrapped by its object equivalent
(a.k.a. "boxed"). Except for `null` and `undefined`, all primitive values
have object equivalents that wrap their primitive value counterparts:

- [`Boolean`](https://mdn.io/Global_Objects/Boolean)
- [`String`](https://mdn.io/Global_Objects/String)
- [`Number`](https://mdn.io/Global_Objects/Number)
- [`Symbol`](https://mdn.io/Global_Objects/Symbol)
- [`BigInt`](https://mdn.io/Global_Objects/BigInt)

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is BoxedPrimitive`

`true` if `value` is a boxed primitive; else, `false`.

## Since

2.0.0

## Example

```ts
import { isBoxedPrimitive } from '@openinf/util-types';

isBoxedPrimitive(false); // ↪ false

isBoxedPrimitive(new Boolean(true)); // ↪ true

isBoxedPrimitive(new Number(0)); // ↪ true

isBoxedPrimitive(0); // ↪ false
```
