[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / isAsyncGeneratorFunction

# Function: isAsyncGeneratorFunction()

```ts
function isAsyncGeneratorFunction(
  value: unknown,
): value is AsyncGeneratorFunction;
```

Defined in: [packages/util-types/src/guards/is-async-generator-function.ts:39](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-types/src/guards/is-async-generator-function.ts#L39)

Detects whether `value` is classified as an
[`AsyncGeneratorFunction`](https://mdn.io/AsyncGeneratorFunction).

**Note:** The `AsyncGeneratorFunction` constructor is not globally
accessible, but can be obtained from existing instances/declarations.
This is a tag-and-shape heuristic, not an internal-brand guarantee. It
avoids calling ordinary getters, but a carefully constructed object or
proxy can produce false positives, and a genuine one given another
`Symbol.toStringTag` is refused. Do not use it as a security boundary.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is AsyncGeneratorFunction`

`true` if `value` is an `AsyncGeneratorFunction`; else, `false`.

## Since

3.0.0

## Example

```ts
import { isAsyncGeneratorFunction } from '@openinf/util-types';

isAsyncGeneratorFunction(function foo() {}); // ↪ false

isAsyncGeneratorFunction(function* foo() {}); // ↪ false

isAsyncGeneratorFunction(async function foo() {}); // ↪ false

isAsyncGeneratorFunction(async function* foo() {}); // ↪ true
```
