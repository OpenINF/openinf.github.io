[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/assert](../README.md) / Assert

# Function: Assert()

```ts
function Assert(
  validator: Validator | (() => Validator),
  name?: string,
  expectation?: string,
): <This, Value>(
  target: ClassAccessorDecoratorTarget<This, Value>,
  context: ClassAccessorDecoratorContext<This, Value>,
) => ClassAccessorDecoratorResult<This, Value>;
```

Defined in: [packages/assert/src/assertions/assert-decorator.ts:59](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/assert/src/assertions/assert-decorator.ts#L59)

Creates a standard decorator for an auto-accessor. Its initializer and every
later assignment must satisfy the provided validator.

TypeScript consumers use standard decorators (`experimentalDecorators` is
`false`) and apply this to an `accessor` declaration. A field decorator
cannot intercept later assignments, while a legacy property decorator is
shadowed by class fields emitted with define semantics. Compile with a
`target` of `es2022` or lower, or to a runtime that can parse an `accessor`
field, which no released Node.js can.

The initializer is validated along with every assignment, and an accessor
with no initializer is initialized to `undefined`, which is a value like any
other here. Either give it one the validator accepts, or let the validator
accept `undefined` and assert elsewhere that it was set -- a constructor
that assigns the accessor does not run early enough to stand in for an
initializer.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `validator` | <code class="sdk-type">\| [Validator](../../util/type-aliases/Validator.md) \| (() => [Validator](../../util/type-aliases/Validator.md))</code> | The guard or validator to assert. |
| `name?` | `string` | The name to use for the value. Defaults to the class and accessor name. |
| `expectation?` | `string` | An expectation message to override the one attached to the guard or validator. |

## Returns

An auto-accessor decorator.

<code class="sdk-type">\<This, Value\>(target: ClassAccessorDecoratorTarget\<This, Value\>, context: ClassAccessorDecoratorContext\<This, Value\>) => ClassAccessorDecoratorResult\<This, Value\></code>

## Since

3.0.0

## Example

```ts
import { Assert } from '@openinf/assert';

class Counter {
  @Assert((value) => typeof value === 'number')
  accessor value: unknown = 0;
}
```
