[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-number](../README.md) / isInt8

# Function: isInt8()

```ts
function isInt8(value: unknown): value is Int8;
```

Defined in: [packages/util-number/src/guards/is-int8.ts:35](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-number/src/guards/is-int8.ts#L35)

Detects whether `value` is a number ToInt8, section 7.1.12 of the
specification, would leave unchanged: an integer from -128 to 127.

`-0` does not pass because the conversion canonicalizes it to `+0`. ToInt8
itself accepts any number, converting one outside the range by wrapping it;
this asks whether the conversion would have anything to do.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is Int8`

`true` if `value` is an 8-bit two’s complement signed integer; else, `false`.

## Since

3.0.0

## Example

```ts
import { isInt8 } from '@openinf/util-number';

isInt8(127); // ↪ true

isInt8(127 + 1); // ↪ false
```
