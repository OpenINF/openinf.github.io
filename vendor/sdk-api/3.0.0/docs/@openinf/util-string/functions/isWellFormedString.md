[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-string](../README.md) / isWellFormedString

# Function: isWellFormedString()

```ts
function isWellFormedString(value: unknown): value is WellFormedString;
```

Defined in: [packages/util-string/src/guards/is-well-formed-string.ts:46](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-string/src/guards/is-well-formed-string.ts#L46)

Detects whether `value` is a well-formed string: one that contains no lone
surrogates, section 22.1 of the specification.

A JavaScript string is a sequence of 16-bit code units, not of characters,
so it can hold a surrogate with no partner. Such a string has no valid UTF-8
encoding, and anything that has to encode it, `encodeURI` and
`TextEncoder` among them, either throws or substitutes the replacement
character. Asking first is how to find out before that happens.

A `String` object is refused, as it is by the other guards here; only a
primitive passes. A failed check can still be a string, so the guard refines
to [WellFormedString](../type-aliases/WellFormedString.md) rather than excluding all strings.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is WellFormedString`

`true` if `value` is a well-formed string; else, `false`.

## Since

3.0.0

## Example

```ts
import { isWellFormedString } from '@openinf/util-string';

isWellFormedString('a😀b'); // ↪ true, a paired surrogate

isWellFormedString('a\uD800b'); // ↪ false, a lone high surrogate

isWellFormedString(''); // ↪ true
```
