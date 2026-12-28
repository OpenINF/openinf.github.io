[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-core](../README.md) / isBoolean

# Function: isBoolean()

```ts
function isBoolean(value: unknown): value is boolean;
```

Defined in: [packages/util-core/src/guards/is-boolean.ts:26](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-core/src/guards/is-boolean.ts#L26)

Detects whether `value` is classified as a
[`Boolean`](https://mdn.io/Global_Objects/Boolean) primitive.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is boolean`

`true` if `value` is a boolean; else, `false`.

## Since

3.0.0

## Example

```ts
import { isBoolean } from '@openinf/util-core';

isBoolean(1); // ↪ false

isBoolean(false); // ↪ true

isBoolean(new Boolean(false)); // ↪ false

isBoolean(null); // ↪ false
```
