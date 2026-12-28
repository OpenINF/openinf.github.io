[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / isBooleanObject

# Function: isBooleanObject()

```ts
function isBooleanObject(value: unknown): value is object & Boolean;
```

Defined in: [packages/util-object/src/guards/is-boolean-object.ts:27](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-object/src/guards/is-boolean-object.ts#L27)

Detects whether `value` is classified as a
[`Boolean`](https://mdn.io/Global_Objects/Boolean) boxed primitive object.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to be identified. |

## Returns

`value is object & Boolean`

`true` if `value` is a `Boolean` object; else, `false`.

## Since

3.0.0

## Example

```ts
import { isBooleanObject } from '@openinf/util-object';

isBooleanObject(new Boolean(false)); // ↪ true

isBooleanObject(true); // ↪ false

isBooleanObject(Boolean(true)); // ↪ false
```
