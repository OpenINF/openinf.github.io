[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-core](../README.md) / isNull

# Function: isNull()

```ts
function isNull(value: unknown): value is null;
```

Defined in: [packages/util-core/src/guards/is-null.ts:21](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-core/src/guards/is-null.ts#L21)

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
