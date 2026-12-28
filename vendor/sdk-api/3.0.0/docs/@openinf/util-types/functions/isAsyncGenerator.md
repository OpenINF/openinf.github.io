[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / isAsyncGenerator

# Function: isAsyncGenerator()

```ts
function isAsyncGenerator(
  value: unknown,
): value is AsyncGenerator<unknown, any, any>;
```

Defined in: [packages/util-types/src/guards/is-async-generator.ts:44](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-types/src/guards/is-async-generator.ts#L44)

Detects whether `value` is classified as an
[`AsyncGenerator`](https://tc39.es/ecma262/#sec-asyncgenerator-objects).

**Note:** The `AsyncGenerator` constructor is not globally accessible, but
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

`value is AsyncGenerator<unknown, any, any>`

`true` if `value` is an `AsyncGenerator`; else, `false`.

## Since

3.0.0

## Example

```ts
import { isAsyncGenerator } from '@openinf/util-types';

async function* count() {
  yield 0;
}

isAsyncGenerator(count()); // ↪ true

isAsyncGenerator(count); // ↪ false
```
