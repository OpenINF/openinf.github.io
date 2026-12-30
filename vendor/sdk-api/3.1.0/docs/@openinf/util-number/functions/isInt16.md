[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-number](../README.md) / isInt16

# Function: isInt16()

```ts
function isInt16(value: unknown): value is Int16;
```

Defined in: [packages/util-number/src/guards/is-int16.ts:35](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-number/src/guards/is-int16.ts#L35)

Detects whether `value` is a number ToInt16, section 7.1.10 of the
specification, would leave unchanged: an integer from -32768 to 32767.

`-0` does not pass because the conversion canonicalizes it to `+0`. ToInt16
itself accepts any number, converting one outside the range by wrapping it;
this asks whether the conversion would have anything to do.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is Int16`

`true` if `value` is a 16-bit two’s complement signed integer; else, `false`.

## Since

3.0.0

## Example

```ts
import { isInt16 } from '@openinf/util-number';

isInt16(32767); // ↪ true

isInt16(32767 + 1); // ↪ false
```
