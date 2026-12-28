[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-string](../README.md) / isEmptyString

# Function: isEmptyString()

```ts
function isEmptyString(value: unknown): value is '';
```

Defined in: [packages/util-string/src/guards/is-empty-string.ts:23](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-string/src/guards/is-empty-string.ts#L23)

Detects whether `value` is a string of length `0`.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is ""`

`true` if `value` is an empty string; else, `false`.

## Since

3.0.0

## Example

```ts
import { isEmptyString } from '@openinf/util-string';

isEmptyString(''); // ↪ true

isEmptyString('foo'); // ↪ false
```
