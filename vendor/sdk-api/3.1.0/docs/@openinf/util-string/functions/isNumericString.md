[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-string](../README.md) / isNumericString

# Function: isNumericString()

```ts
function isNumericString(value: unknown): value is NumericString;
```

Defined in: [packages/util-string/src/guards/is-numeric-string.ts:34](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-string/src/guards/is-numeric-string.ts#L34)

Detects whether `value` is a string that `Number` reads as a number.

It takes whatever `Number` takes: spaces around the digits, an exponent, a
`0x`, `0o` or `0b` prefix, and `Infinity`. A blank string, which `Number`
reads as zero, is refused.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is NumericString`

`true` if `value` is a numeric string; else, `false`.

## Since

3.0.0

## Example

```ts
import { isNumericString } from '@openinf/util-string';

isNumericString('1.5'); // ↪ true

isNumericString('1.5px'); // ↪ false

isNumericString(''); // ↪ false
```
