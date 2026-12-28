[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/assert](../README.md) / assertValue

# Function: assertValue()

## Call Signature

```ts
function assertValue<T>(
  guard: Guard<T> | (() => Guard<T>),
  value: unknown,
  name?: string,
  expectation?: string,
): asserts value is T;
```

Defined in: [packages/assert/src/assertions/assert-value.ts:55](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/assert/src/assertions/assert-value.ts#L55)

Asserts that a value satisfies a provided guard and is therefore of the type
returned by the guard.

### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> `T` |

### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `guard` | <code class="sdk-type">\| [Guard](../../util/type-aliases/Guard.md)\<T\> \| (() => [Guard](../../util/type-aliases/Guard.md)\<T\>)</code> | The guard to call with the value. |
| `value` | `unknown` | The value to check. |
| `name?` | `string` | An optional name for the value to use in the error message. |
| `expectation?` | `string` | An optional expectation string to use in the error message. Will override the expectation string attached to the guard. |

### Returns

`asserts value is T`

### Since

3.0.0

### Example

```ts
import { assertValue } from '@openinf/assert';
import { isString } from '@openinf/util-core';

function greet(name: unknown): string {
  assertValue(isString, name, 'name');
  return `Hello, ${name}`; // narrowed to `string`
}

greet('Ada'); // ↪ 'Hello, Ada'

try {
  greet(42);
} catch (error) {
  // The name is quoted with curly quotes where the terminal supports them.
  (error as Error).message.includes('to be a string'); // ↪ true
}
```

## Call Signature

```ts
function assertValue(
  validator: Validator | (() => Validator),
  value: unknown,
  name?: string,
  expectation?: string,
): void;
```

Defined in: [packages/assert/src/assertions/assert-value.ts:69](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/assert/src/assertions/assert-value.ts#L69)

Asserts that a value satisfies a provided validator.

### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `validator` | <code class="sdk-type">\| [Validator](../../util/type-aliases/Validator.md) \| (() => [Validator](../../util/type-aliases/Validator.md))</code> | The validator to call with the value. |
| `value` | `unknown` | The value to check. |
| `name?` | `string` | An optional name for the value to be used in the error message. |
| `expectation?` | `string` | An optional expectation string to use in the error message. Will override the expectation string attached to the validator. |

### Returns

`void`
