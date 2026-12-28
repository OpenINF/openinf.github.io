[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / isGeneratorFunction

# Function: isGeneratorFunction()

```ts
function isGeneratorFunction(value: unknown): value is GeneratorFunction;
```

Defined in: [packages/util-types/src/guards/is-generator-function.ts:33](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-types/src/guards/is-generator-function.ts#L33)

Detects whether `value` is classified as a
[`GeneratorFunction`](https://mdn.io/Global_Objects/GeneratorFunction).

**Note:** The `GeneratorFunction` constructor is not globally accessible, but
can be obtained from existing instances/declarations.
This is a tag-and-shape heuristic, not an internal-brand guarantee. It
avoids calling ordinary getters, but a carefully constructed object or
proxy can produce false positives, and a genuine one given another
`Symbol.toStringTag` is refused. Do not use it as a security boundary.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is GeneratorFunction`

`true` if `value` is a `GeneratorFunction`; else, `false`.

## Since

2.0.0

## Example

```ts
import { isGeneratorFunction } from '@openinf/util-types';

isGeneratorFunction(function* foo() {}); // ↪ true

isGeneratorFunction(function foo() {}); // ↪ false
```
