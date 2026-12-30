[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-number](../README.md) / isInteger

# Function: isInteger()

```ts
function isInteger(value: unknown): value is Integer;
```

Defined in: [packages/util-number/src/guards/is-integer.ts:34](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-number/src/guards/is-integer.ts#L34)

Detects whether `value` is an integer: a number primitive with no
fractional part. A `Number` object is refused.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is Integer`

`true` if `value` is an integer; else, `false`.

## Since

3.0.0

## Example

```ts
import { isInteger } from '@openinf/util-number';

isInteger(3); // ↪ true

isInteger(3.5); // ↪ false

isInteger('3'); // ↪ false
```
