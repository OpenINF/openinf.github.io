[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-date](../README.md) / isTemporalPlainTime

# Function: isTemporalPlainTime()

```ts
function isTemporalPlainTime(value: unknown): value is PlainTime;
```

Defined in: [packages/util-date/src/guards/is-temporal-plain-time.ts:32](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-date/src/guards/is-temporal-plain-time.ts#L32)

Detects whether `value` is a
[`Temporal.PlainTime`](https://mdn.io/Global_Objects/Temporal/PlainTime),
a wall-clock time with no date and no time zone.

The check is for the internal slots only `Temporal.PlainTime` gives an
object, so no other Temporal type passes, and neither does a look-alike
carrying `Symbol.toStringTag`. In a runtime without `Temporal`, nothing
does.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is PlainTime`

`true` if `value` is a `Temporal.PlainTime`; else, `false`.

## Since

3.0.0

## Example

```ts
import { isTemporalPlainTime } from '@openinf/util-date';

isTemporalPlainTime(Temporal.PlainTime.from('12:30')); // ↪ true

isTemporalPlainTime(new Date()); // ↪ false
```
