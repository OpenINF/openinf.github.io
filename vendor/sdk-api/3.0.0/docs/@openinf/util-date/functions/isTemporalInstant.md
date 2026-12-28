[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-date](../README.md) / isTemporalInstant

# Function: isTemporalInstant()

```ts
function isTemporalInstant(value: unknown): value is Instant;
```

Defined in: [packages/util-date/src/guards/is-temporal-instant.ts:32](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-date/src/guards/is-temporal-instant.ts#L32)

Detects whether `value` is a
[`Temporal.Instant`](https://mdn.io/Global_Objects/Temporal/Instant),
an exact point in time, counted in nanoseconds since the epoch.

The check is for the internal slots only `Temporal.Instant` gives an
object, so no other Temporal type passes, and neither does a look-alike
carrying `Symbol.toStringTag`. In a runtime without `Temporal`, nothing
does.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is Instant`

`true` if `value` is a `Temporal.Instant`; else, `false`.

## Since

3.0.0

## Example

```ts
import { isTemporalInstant } from '@openinf/util-date';

isTemporalInstant(Temporal.Now.instant()); // ↪ true

isTemporalInstant(new Date()); // ↪ false
```
