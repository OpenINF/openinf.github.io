[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-number](../README.md) / isNaN

# Function: isNaN()

```ts
function isNaN(value: unknown): value is NaN;
```

Defined in: [packages/util-number/src/guards/is-nan.ts:36](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-number/src/guards/is-nan.ts#L36)

Detects whether `value` is [`NaN`](https://mdn.io/Global_Objects/NaN).

**Note:** This function is based on
[`Number.isNaN`](https://mdn.io/Number/isNaN) and is not the same as
global [`isNaN`](https://mdn.io/isNaN) which returns `true` for
`undefined` and other non-number values.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is NaN`

`true` if `value` is `NaN`; else, `false`.

## Since

3.0.0

## Example

```ts
import { isNaN } from '@openinf/util-number';

isNaN(NaN); // ↪ true

isNaN(new Number(NaN)); // ↪ false

isNaN(undefined); // ↪ false
```
