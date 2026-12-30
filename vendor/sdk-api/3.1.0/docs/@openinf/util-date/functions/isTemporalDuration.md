[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-date](../README.md) / isTemporalDuration

# Function: isTemporalDuration()

```ts
function isTemporalDuration(value: unknown): value is Duration;
```

Defined in: [packages/util-date/src/guards/is-temporal-duration.ts:32](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-date/src/guards/is-temporal-duration.ts#L32)

Detects whether `value` is a
[`Temporal.Duration`](https://mdn.io/Global_Objects/Temporal/Duration),
a length of time.

The check is for the internal slots only `Temporal.Duration` gives an
object, so no other Temporal type passes, and neither does a look-alike
carrying `Symbol.toStringTag`. In a runtime without `Temporal`, nothing
does.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is Duration`

`true` if `value` is a `Temporal.Duration`; else, `false`.

## Since

3.0.0

## Example

```ts
import { isTemporalDuration } from '@openinf/util-date';

isTemporalDuration(Temporal.Duration.from({ days: 1 })); // ↪ true

isTemporalDuration(new Date()); // ↪ false
```
