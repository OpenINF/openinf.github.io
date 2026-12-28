[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-core](../README.md) / isNonNullish

# Function: isNonNullish()

```ts
function isNonNullish<T = unknown>(value: T): value is NonNullable<T>;
```

Defined in: [packages/util-core/src/guards/is-non-nullish.ts:25](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-core/src/guards/is-non-nullish.ts#L25)

Detects whether `value` neither evaluates to
[`null`](https://mdn.io/Global_Objects/null) nor
[`undefined`](https://mdn.io/Global_Objects/undefined).

## Type Parameters

| Type Parameter | Default type |
| ------ | ------ |
| <a id="type-parameter-t"></a> `T` | `unknown` |

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `T` | The value to identify. |

## Returns

`value is NonNullable<T>`

`true` if `value` is non-nullish; else, `false`.

## Since

3.0.0

## Example

```ts
import { isNonNullish } from '@openinf/util-core';

isNonNullish(null); // ↪ false

isNonNullish(void 0); // ↪ false

isNonNullish(NaN); // ↪ true
```
