[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-string](../README.md) / isNonBlankString

# Function: isNonBlankString()

```ts
function isNonBlankString(value: unknown): value is NonBlankString;
```

Defined in: [packages/util-string/src/guards/is-non-blank-string.ts:31](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-string/src/guards/is-non-blank-string.ts#L31)

Detects whether `value` is a string with something in it other than
whitespace, which is what a form field that has to be filled in needs.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is NonBlankString`

`true` if `value` is a non-blank string; else, `false`.

## Since

3.0.0

## Example

```ts
import { isNonBlankString } from '@openinf/util-string';

isNonBlankString('a'); // ↪ true

isNonBlankString(' '); // ↪ false

isNonBlankString(''); // ↪ false
```
