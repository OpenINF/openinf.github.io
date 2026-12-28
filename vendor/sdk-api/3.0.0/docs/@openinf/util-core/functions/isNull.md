[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-core](../README.md) / isNull

# Function: isNull()

```ts
function isNull(value: unknown): value is null;
```

Defined in: [packages/util-core/src/guards/is-null.ts:23](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-core/src/guards/is-null.ts#L23)

Detects whether `value` is [`null`](https://mdn.io/Global_Objects/null).

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is null`

`true` if `value` is `null`; else, `false`.

## Since

3.0.0

## Example

```ts
import { isNull } from '@openinf/util-core';

isNull(NaN); // ↪ false

isNull(undefined); // ↪ false

isNull(null); // ↪ true
```
