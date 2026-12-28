[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / isDate

# Function: isDate()

```ts
function isDate(value: unknown): value is Date;
```

Defined in: [packages/util-date/src/guards/is-date.ts:36](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-date/src/guards/is-date.ts#L36)

Detects whether `value` is classified as a
[`Date`](https://mdn.io/Global_Objects/Date).

This is a type check, not a validity check: an Invalid Date (one whose
time value is `NaN`) is still a `Date`, so it satisfies this guard. That
matches `node:util`'s `types.isDate`, as well as `lodash.isDate` and
`@sindresorhus/is`'s `is.date`. Use `isValidDate` to additionally require a
usable time value.

The check is for the time value only the `Date` constructor gives an object,
so a look-alike that sets `Symbol.toStringTag` to `'Date'`, or inherits from
`Date.prototype`, is refused.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is Date`

`true` if `value` is a `Date`; else, `false`.

## Since

3.0.0

## Example

```ts
import { isDate } from '@openinf/util-date';

isDate(new Date(91, 1)); // ↪ true

isDate(new Date(NaN)); // ↪ true (an Invalid Date is still a Date)

isDate('Sun February 28 2021'); // ↪ false
```
