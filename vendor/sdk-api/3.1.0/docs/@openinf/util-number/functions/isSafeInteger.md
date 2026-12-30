[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-number](../README.md) / isSafeInteger

# Function: isSafeInteger()

```ts
function isSafeInteger(value: unknown): value is SafeInteger;
```

Defined in: [packages/util-number/src/guards/is-safe-integer.ts:33](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-number/src/guards/is-safe-integer.ts#L33)

Detects whether `value` is a safe integer, as `Number.isSafeInteger` does:
an integer between -(2^53 - 1) and 2^53 - 1.

Beyond that range a double cannot hold every integer, so one value stands
for several: `2 ** 53` and `2 ** 53 + 1` are the same number. `isInteger`
accepts those; this does not.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is SafeInteger`

`true` if `value` is a safe integer; else, `false`.

## Since

3.0.0

## Example

```ts
import { isSafeInteger } from '@openinf/util-number';

isSafeInteger(2 ** 53 - 1); // ↪ true

isSafeInteger(2 ** 53); // ↪ false
```
