[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-number](../README.md) / isUint8

# Function: isUint8()

```ts
function isUint8(value: unknown): value is Uint8;
```

Defined in: [packages/util-number/src/guards/is-uint8.ts:35](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-number/src/guards/is-uint8.ts#L35)

Detects whether `value` is a number ToUint8, section 7.1.13 of the
specification, would leave unchanged: an integer from 0 to 255.

`-0` does not pass because the conversion canonicalizes it to `+0`. ToUint8
itself accepts any number, converting one outside the range by wrapping it;
this asks whether the conversion would have anything to do.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is Uint8`

`true` if `value` is an 8-bit unsigned integer; else, `false`.

## Since

3.0.0

## Example

```ts
import { isUint8 } from '@openinf/util-number';

isUint8(255); // ↪ true

isUint8(255 + 1); // ↪ false
```
