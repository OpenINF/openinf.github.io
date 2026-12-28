[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-string](../README.md) / isNonEmptyString

# Function: isNonEmptyString()

```ts
function isNonEmptyString(value: unknown): value is NonEmptyString;
```

Defined in: [packages/util-string/src/guards/is-non-empty-string.ts:33](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-string/src/guards/is-non-empty-string.ts#L33)

Detects whether `value` is a string of length greater than `0`.

A failed check can still be a string, the empty one, so the guard refines to
[NonEmptyString](../type-aliases/NonEmptyString.md) rather than excluding all strings.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is NonEmptyString`

`true` if `value` is a non-empty string; else, `false`.

## Since

3.0.0

## Example

```ts
import { isNonEmptyString } from '@openinf/util-string';

isNonEmptyString('foo'); // ↪ true

isNonEmptyString(''); // ↪ false
```
