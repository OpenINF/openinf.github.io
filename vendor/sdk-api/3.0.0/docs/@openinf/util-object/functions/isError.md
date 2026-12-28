[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / isError

# Function: isError()

```ts
function isError(value: unknown): value is Error;
```

Defined in: [packages/util-object/src/guards/is-error.ts:34](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-object/src/guards/is-error.ts#L34)

Detects whether `value` is Error-like: an object the language, a host, or
another realm treats as an error.

It accepts anything with the current realm's `globalThis.Error.prototype` in
its prototype chain, and anything tagged `Error`, `Exception` or
`DOMException`. Cross-realm native errors can therefore pass through the tag
check. An object made by `Object.create(Error.prototype)`, which has no error
of its own to report, passes in the current realm too.

For the narrower question of whether a value was created as an error, and
has the `[[ErrorData]]` internal slot to show for it, use `isNativeError`,
which is what `Error.isError` asks.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is Error`

`true` if `value` is an `Error`; else, `false`.

## Since

3.0.0

## Example

```ts
import { isError } from '@openinf/util-object';

isError(new Error('foo')); // ↪ true

isError({ message: 'foo', name: 'bar' }); // ↪ false

isError(Object.create(Error.prototype)); // ↪ true
```
