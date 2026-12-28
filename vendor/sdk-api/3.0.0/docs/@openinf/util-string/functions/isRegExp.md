[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-string](../README.md) / isRegExp

# Function: isRegExp()

```ts
function isRegExp(value: unknown): value is RegExp;
```

Defined in: [packages/util-string/src/guards/is-reg-exp.ts:31](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-string/src/guards/is-reg-exp.ts#L31)

Detects whether `value` is classified as a
[`RegExp`](https://mdn.io/Global_Objects/RegExp) object.

This asks for the `[[RegExpMatcher]]` internal slot only the `RegExp`
constructor gives an object, as `node:util`'s `types.isRegExp` does. It is
not the specification's IsRegExp operation, section 7.2.6, which the string
methods use: that one asks for `Symbol.match` first, so an ordinary object
carrying that property counts as a regular expression for them, and does not
here.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is RegExp`

`true` if `value` is a `RegExp`; else, `false`.

## Since

3.0.0

## Example

```ts
import { isRegExp } from '@openinf/util-string';

isRegExp(/abc/); // ↪ true

isRegExp('/abc/'); // ↪ false

isRegExp({ [Symbol.match]: true }); // ↪ false
```
