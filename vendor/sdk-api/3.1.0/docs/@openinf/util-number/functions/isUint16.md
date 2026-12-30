[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-number](../README.md) / isUint16

# Function: isUint16()

```ts
function isUint16(value: unknown): value is Uint16;
```

Defined in: [packages/util-number/src/guards/is-uint16.ts:35](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-number/src/guards/is-uint16.ts#L35)

Detects whether `value` is a number ToUint16, section 7.1.11 of the
specification, would leave unchanged: an integer from 0 to 65535.

`-0` does not pass because the conversion canonicalizes it to `+0`. ToUint16
itself accepts any number, converting one outside the range by wrapping it;
this asks whether the conversion would have anything to do.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is Uint16`

`true` if `value` is a 16-bit unsigned integer; else, `false`.

## Since

3.0.0

## Example

```ts
import { isUint16 } from '@openinf/util-number';

isUint16(65535); // ↪ true

isUint16(65535 + 1); // ↪ false
```
