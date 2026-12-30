[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-date](../README.md) / isTemporalZonedDateTime

# Function: isTemporalZonedDateTime()

```ts
function isTemporalZonedDateTime(value: unknown): value is ZonedDateTime;
```

Defined in: [packages/util-date/src/guards/is-temporal-zoned-date-time.ts:32](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-date/src/guards/is-temporal-zoned-date-time.ts#L32)

Detects whether `value` is a
[`Temporal.ZonedDateTime`](https://mdn.io/Global_Objects/Temporal/ZonedDateTime),
a date and time in a particular time zone.

The check is for the internal slots only `Temporal.ZonedDateTime` gives an
object, so no other Temporal type passes, and neither does a look-alike
carrying `Symbol.toStringTag`. In a runtime without `Temporal`, nothing
does.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is ZonedDateTime`

`true` if `value` is a `Temporal.ZonedDateTime`; else, `false`.

## Since

3.0.0

## Example

```ts
import { isTemporalZonedDateTime } from '@openinf/util-date';

isTemporalZonedDateTime(Temporal.Now.zonedDateTimeISO()); // ↪ true

isTemporalZonedDateTime(new Date()); // ↪ false
```
