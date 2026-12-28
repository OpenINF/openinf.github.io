[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / isAsyncFunction

# Function: isAsyncFunction()

```ts
function isAsyncFunction(value: unknown): boolean;
```

Defined in: [packages/util-types/src/guards/is-async-function.ts:33](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-types/src/guards/is-async-function.ts#L33)

Detects whether `value` is classified as an
[`AsyncFunction`](https://mdn.io/Global_Objects/AsyncFunction).

**Note:** The `AsyncFunction` constructor is not globally accessible, but can
be obtained from existing instances/declarations.
This is a tag-and-shape heuristic, not an internal-brand guarantee. It
avoids calling ordinary getters, but a carefully constructed object or
proxy can produce false positives, and a genuine one given another
`Symbol.toStringTag` is refused. Do not use it as a security boundary.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`boolean`

`true` if `value` is an `AsyncFunction`; else, `false`.

## Since

2.0.0

## Example

```ts
import { isAsyncFunction } from '@openinf/util-types';

isAsyncFunction(async function foo() {}); // ↪ true

isAsyncFunction(function foo() {}); // ↪ false
```
