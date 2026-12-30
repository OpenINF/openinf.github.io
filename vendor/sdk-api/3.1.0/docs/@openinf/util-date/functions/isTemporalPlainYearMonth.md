[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-date](../README.md) / isTemporalPlainYearMonth

# Function: isTemporalPlainYearMonth()

```ts
function isTemporalPlainYearMonth(value: unknown): value is PlainYearMonth;
```

Defined in: [packages/util-date/src/guards/is-temporal-plain-year-month.ts:32](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-date/src/guards/is-temporal-plain-year-month.ts#L32)

Detects whether `value` is a
[`Temporal.PlainYearMonth`](https://mdn.io/Global_Objects/Temporal/PlainYearMonth),
a year and month with no day.

The check is for the internal slots only `Temporal.PlainYearMonth` gives an
object, so no other Temporal type passes, and neither does a look-alike
carrying `Symbol.toStringTag`. In a runtime without `Temporal`, nothing
does.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is PlainYearMonth`

`true` if `value` is a `Temporal.PlainYearMonth`; else, `false`.

## Since

3.0.0

## Example

```ts
import { isTemporalPlainYearMonth } from '@openinf/util-date';

isTemporalPlainYearMonth(Temporal.PlainYearMonth.from('2026-09')); // ↪ true

isTemporalPlainYearMonth(new Date()); // ↪ false
```
