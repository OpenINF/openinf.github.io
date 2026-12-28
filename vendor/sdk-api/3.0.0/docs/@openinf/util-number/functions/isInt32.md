[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-number](../README.md) / isInt32

# Function: isInt32()

```ts
function isInt32(value: unknown): value is Int32;
```

Defined in: [packages/util-number/src/guards/is-int32.ts:31](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-number/src/guards/is-int32.ts#L31)

Detects whether `value` is classified as an `Int32`.

`-0` passes, since it is equal to `0`. Use `isNegativeZero` to tell them
apart.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to be identified. |

## Returns

`value is Int32`

`true` if `value` is an int32; else, `false`.

## Since

3.0.0

## Example

```ts
import { isInt32 } from '@openinf/util-number';

isInt32(123); // ↪ true

isInt32('123'); // ↪ false
```
