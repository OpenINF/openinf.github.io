[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-date](../README.md) / isTemporalPlainDate

# Function: isTemporalPlainDate()

```ts
function isTemporalPlainDate(value: unknown): value is PlainDate;
```

Defined in: [packages/util-date/src/guards/is-temporal-plain-date.ts:32](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-date/src/guards/is-temporal-plain-date.ts#L32)

Detects whether `value` is a
[`Temporal.PlainDate`](https://mdn.io/Global_Objects/Temporal/PlainDate),
a calendar date with no time and no time zone.

The check is for the internal slots only `Temporal.PlainDate` gives an
object, so no other Temporal type passes, and neither does a look-alike
carrying `Symbol.toStringTag`. In a runtime without `Temporal`, nothing
does.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is PlainDate`

`true` if `value` is a `Temporal.PlainDate`; else, `false`.

## Since

3.0.0

## Example

```ts
import { isTemporalPlainDate } from '@openinf/util-date';

isTemporalPlainDate(Temporal.PlainDate.from('2026-09-16')); // ↪ true

isTemporalPlainDate(new Date()); // ↪ false
```
