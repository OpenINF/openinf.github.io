[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-date](../README.md) / isTemporalPlainDateTime

# Function: isTemporalPlainDateTime()

```ts
function isTemporalPlainDateTime(value: unknown): value is PlainDateTime;
```

Defined in: [packages/util-date/src/guards/is-temporal-plain-date-time.ts:32](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-date/src/guards/is-temporal-plain-date-time.ts#L32)

Detects whether `value` is a
[`Temporal.PlainDateTime`](https://mdn.io/Global_Objects/Temporal/PlainDateTime),
a date and time with no time zone.

The check is for the internal slots only `Temporal.PlainDateTime` gives an
object, so no other Temporal type passes, and neither does a look-alike
carrying `Symbol.toStringTag`. In a runtime without `Temporal`, nothing
does.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is PlainDateTime`

`true` if `value` is a `Temporal.PlainDateTime`; else, `false`.

## Since

3.0.0

## Example

```ts
import { isTemporalPlainDateTime } from '@openinf/util-date';

isTemporalPlainDateTime(Temporal.PlainDateTime.from('2026-09-16T12:30')); // ↪ true

isTemporalPlainDateTime(new Date()); // ↪ false
```
