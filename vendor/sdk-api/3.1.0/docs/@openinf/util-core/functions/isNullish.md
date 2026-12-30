[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-core](../README.md) / isNullish

# Function: isNullish()

```ts
function isNullish(value: unknown): value is Nullish;
```

Defined in: [packages/util-core/src/guards/is-nullish.ts:30](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-core/src/guards/is-nullish.ts#L30)

Detects whether `value` evaluates to either
[`null`](https://mdn.io/Global_Objects/null) or
[`undefined`](https://mdn.io/Global_Objects/undefined).

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is Nullish`

`true` if `value` is nullish; else, `false`.

## Since

3.0.0

## Example

```ts
import { isNullish } from '@openinf/util-core';

isNullish(null); // ↪ true

isNullish(void 0); // ↪ true

isNullish(NaN); // ↪ false
```
