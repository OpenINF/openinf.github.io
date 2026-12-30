[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-core](../README.md) / isAny

# Function: isAny()

```ts
function isAny(_value: unknown): _value is any;
```

Defined in: [packages/util-core/src/guards/is-any.ts:20](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-core/src/guards/is-any.ts#L20)

Type guard that detects whether `value` is an `any` value (always true).

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `_value` | `unknown` | The value to identify. |

## Returns

`_value is any`

`true` if `value` is `any` (always).

## Since

3.0.0

## Example

```ts
import { isAny } from '@openinf/util-core';

isAny(undefined); // ↪ true
isAny({ any: 'thing' }); // ↪ true
```
