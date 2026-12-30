[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-date](../README.md) / isValidDate

# Function: isValidDate()

```ts
function isValidDate(value: unknown): value is ValidDate;
```

Defined in: [packages/util-date/src/guards/is-valid-date.ts:46](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-date/src/guards/is-valid-date.ts#L46)

Detects whether `value` is a [`Date`](https://mdn.io/Global_Objects/Date)
representing a usable point in time.

`isDate` is a type check and accepts an Invalid Date, since one is still a
`Date` object. This additionally requires the time value not be `NaN`,
which is the distinction `@sindresorhus/is` draws between `is.date` and
`is.validDate`.
A failed check can still be a Date, so the guard refines to [ValidDate](../type-aliases/ValidDate.md)
rather than excluding every Date from its false branch.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is ValidDate`

`true` if `value` is a valid `Date`; else, `false`.

## Since

3.0.0

## Example

```ts
import { isValidDate } from '@openinf/util-date';

isValidDate(new Date(91, 1)); // ↪ true

isValidDate(new Date(NaN)); // ↪ false

isValidDate(new Date('nope')); // ↪ false

isValidDate('Sun February 28 2021'); // ↪ false
```
