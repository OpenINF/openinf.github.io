[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-core](../README.md) / isUnknown

# Function: isUnknown()

```ts
function isUnknown(_value: unknown): _value is unknown;
```

Defined in: [packages/util-core/src/guards/is-unknown.ts:22](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-core/src/guards/is-unknown.ts#L22)

Detects whether `value` is an `unknown` value (always true).

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `_value` | `unknown` | The value to identify. |

## Returns

`_value is unknown`

`true` if `value` is `unknown` (always).

## Since

3.0.0

## Example

```ts
import { isUnknown } from '@openinf/util-core';

isUnknown(null); // ↪ true
isUnknown(Symbol('x')); // ↪ true
```
