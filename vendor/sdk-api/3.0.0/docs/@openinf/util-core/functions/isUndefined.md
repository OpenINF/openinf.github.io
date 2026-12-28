[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-core](../README.md) / isUndefined

# Function: isUndefined()

```ts
function isUndefined(value: unknown): value is undefined;
```

Defined in: [packages/util-core/src/guards/is-undefined.ts:24](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-core/src/guards/is-undefined.ts#L24)

Detects whether `value` is
[`undefined`](https://mdn.io/Global_Objects/undefined).

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is undefined`

`true` if `value` is `undefined`; else, `false`.

## Since

3.0.0

## Example

```ts
import { isUndefined } from '@openinf/util-core';

isUndefined(void 0); // ↪ true

isUndefined(undefined); // ↪ true

isUndefined(null); // ↪ false
```
