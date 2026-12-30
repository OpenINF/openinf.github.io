[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/assert](../README.md) / assert

# Function: assert()

```ts
function assert(
  expression: unknown,
  msg?: string | (() => string),
): asserts expression;
```

Defined in: [packages/assert/src/assertions/assert.ts:37](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/assert/src/assertions/assert.ts#L37)

Asserts that an expression evaluates to `true` or throws an error if not.

Only `true` itself passes. A truthy value such as `'text'` or `1` throws, so
write the comparison out: `assert(name !== '')`, not `assert(name)`.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `expression` | `unknown` | An expression to assert is true. |
| `msg?` | <code class="sdk-type">string \| (() => string)</code> | The message to use in the thrown error. Accepts a function that can be called to generate the message to improve performance. |

## Returns

`asserts expression`

## Since

3.0.0

## Throws

if `expression` does not evaluate to `true`.

## Example

```ts
import { assert } from '@openinf/assert';

function half(n: number): number {
  assert(n % 2 === 0, () => `Expected an even number, got ${n}`);
  return n / 2;
}

half(8); // ↪ 4

try {
  half(3);
} catch (error) {
  (error as Error).message; // ↪ 'Expected an even number, got 3'
}
```
