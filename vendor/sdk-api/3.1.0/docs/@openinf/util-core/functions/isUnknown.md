[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-core](../README.md) / isUnknown

# Function: isUnknown()

```ts
function isUnknown(_value: unknown): _value is unknown;
```

Defined in: [packages/util-core/src/guards/is-unknown.ts:20](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-core/src/guards/is-unknown.ts#L20)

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
