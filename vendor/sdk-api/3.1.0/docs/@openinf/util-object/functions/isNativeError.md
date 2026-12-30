[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / isNativeError

# Function: isNativeError()

```ts
function isNativeError(value: unknown): value is Error;
```

Defined in: [packages/util-object/src/guards/is-native-error.ts:37](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/guards/is-native-error.ts#L37)

Determines whether the passed value is one of the native error types:
- [`Error`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error)
- [`EvalError`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/EvalError)
- [`RangeError`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RangeError)
- [`ReferenceError`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ReferenceError)
- [`SyntaxError`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SyntaxError)
- [`TypeError`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypeError)
- [`URIError`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/URIError)
- [`AggregateError`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AggregateError)
- [`InternalError`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/InternalError)

Asks whether the value has the `[[ErrorData]]` internal slot, as
`Error.isError` does, and uses it where available. On the Node.js 22 line,
which lacks it, `node:util`'s `types.isNativeError` asks the same question,
so every supported Node.js gives the same answer. Other engines without
either fall back to the legacy cross-realm tag, and to local error ancestry
when a custom tag hides it; forged prototypes and proxy traps can fool that
fallback. Do not use it as a security boundary.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to be checked. |

## Returns

`value is Error`

`true` if the value is a native error; otherwise, `false`.

## Since

3.0.0

## Example

```ts
import { isNativeError } from '@openinf/util-object';

isNativeError(new TypeError('bad')); // ↪ true
isNativeError({ name: 'Error', message: 'fake' }); // ↪ false
```
