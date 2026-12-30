[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-number](../README.md) / isUint32

# Function: isUint32()

```ts
function isUint32(value: unknown): value is Uint32;
```

Defined in: [packages/util-number/src/guards/is-uint32.ts:31](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-number/src/guards/is-uint32.ts#L31)

Detects whether `value` is classified as a `Uint32`.

`-0` passes, since it is equal to `0`. Use `isNegativeZero` to tell them
apart.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to be identified. |

## Returns

`value is Uint32`

`true` if `value` is a uint32; else, `false`.

## Since

3.0.0

## Example

```ts
import { isUint32 } from '@openinf/util-number';

isUint32(123); // ↪ true

isUint32('123'); // ↪ false
```
