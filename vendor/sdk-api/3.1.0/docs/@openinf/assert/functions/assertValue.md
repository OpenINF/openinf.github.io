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

Defined in: [packages/assert/src/assertions/assert-value.ts:79](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/assert/src/assertions/assert-value.ts#L79)

Asserts that a value satisfies a provided guard and is therefore of the type
returned by the guard.

When the guard is made from others, as hasInterface makes one, the
message also names up to three parts of the value that are wrong, and says
what each has to be.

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

### Examples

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

Finding out which part of an object is wrong:
```ts
import { assertValue } from '@openinf/assert';
import { hasInterface, isNumber, isString } from '@openinf/util-core';

const isUser = hasInterface<{ name: string; age: number }>('User', {
  name: isString,
  age: isNumber,
});

try {
  assertValue(isUser, { name: 'Ada', age: '36' }, 'user');
} catch (error) {
  // Expected “user” to implement 'User' but received:
  // {"name":"Ada","age":"36"} (“age” has to be a number)
  (error as Error).message.includes('has to be a number'); // ↪ true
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

Defined in: [packages/assert/src/assertions/assert-value.ts:93](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/assert/src/assertions/assert-value.ts#L93)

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
