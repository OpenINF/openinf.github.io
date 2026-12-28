[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-string](../README.md) / isBlankString

# Function: isBlankString()

```ts
function isBlankString(value: unknown): value is BlankString;
```

Defined in: [packages/util-string/src/guards/is-blank-string.ts:34](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-string/src/guards/is-blank-string.ts#L34)

Detects whether `value` is a string with nothing in it but whitespace, or
nothing at all.

Whitespace is what `trim` takes away, line breaks and the byte-order mark
among it.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is BlankString`

`true` if `value` is a blank string; else, `false`.

## Since

3.0.0

## Example

```ts
import { isBlankString } from '@openinf/util-string';

isBlankString(' \n'); // ↪ true

isBlankString(''); // ↪ true

isBlankString(' a '); // ↪ false
```
