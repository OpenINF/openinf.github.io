[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-string](../README.md) / isEmptyString

# Function: isEmptyString()

```ts
function isEmptyString(value: unknown): value is '';
```

Defined in: [packages/util-string/src/guards/is-empty-string.ts:21](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-string/src/guards/is-empty-string.ts#L21)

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
