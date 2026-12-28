[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-core](../README.md) / isFunction

# Function: isFunction()

```ts
function isFunction(value: unknown): value is AnyFunction;
```

Defined in: [packages/util-core/src/guards/is-function.ts:30](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-core/src/guards/is-function.ts#L30)

Detects whether `value` is classified as a
[`Function`](https://mdn.io/Global_Objects/Function) object.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is AnyFunction`

`true` if `value` is a function; else, `false`.

## Since

3.0.0

## Example

```ts
import { isFunction } from '@openinf/util-core';

isFunction(class foo {}); // ↪ true

isFunction(() => {}); // ↪ true

isFunction(async () => {}); // ↪ true

isFunction(function* bar() {}); // ↪ true

isFunction(Math.round); // ↪ true

isFunction(/abc/); // ↪ false
```
