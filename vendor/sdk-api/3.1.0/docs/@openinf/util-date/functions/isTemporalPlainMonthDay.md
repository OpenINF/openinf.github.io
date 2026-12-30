[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-date](../README.md) / isTemporalPlainMonthDay

# Function: isTemporalPlainMonthDay()

```ts
function isTemporalPlainMonthDay(value: unknown): value is PlainMonthDay;
```

Defined in: [packages/util-date/src/guards/is-temporal-plain-month-day.ts:32](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-date/src/guards/is-temporal-plain-month-day.ts#L32)

Detects whether `value` is a
[`Temporal.PlainMonthDay`](https://mdn.io/Global_Objects/Temporal/PlainMonthDay),
a month and day with no year.

The check is for the internal slots only `Temporal.PlainMonthDay` gives an
object, so no other Temporal type passes, and neither does a look-alike
carrying `Symbol.toStringTag`. In a runtime without `Temporal`, nothing
does.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is PlainMonthDay`

`true` if `value` is a `Temporal.PlainMonthDay`; else, `false`.

## Since

3.0.0

## Example

```ts
import { isTemporalPlainMonthDay } from '@openinf/util-date';

isTemporalPlainMonthDay(Temporal.PlainMonthDay.from('09-16')); // ↪ true

isTemporalPlainMonthDay(new Date()); // ↪ false
```
