[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / isSymbolObject

# Function: isSymbolObject()

```ts
function isSymbolObject(value: unknown): value is object & Symbol;
```

Defined in: [packages/util-object/src/guards/is-symbol-object.ts:27](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-object/src/guards/is-symbol-object.ts#L27)

Detects whether `value` is classified as a
[`Symbol`](https://mdn.io/Global_Objects/Symbol) boxed primitive object.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to be identified. |

## Returns

`value is object & Symbol`

`true` if `value` is a `Symbol` object; else, `false`.

## Since

3.0.0

## Example

```ts
import { isSymbolObject } from '@openinf/util-object';

isSymbolObject(Symbol.iterator); // ↪ false

isSymbolObject(Symbol('foo')); // ↪ false

isSymbolObject(Object(Symbol('foo'))); // ↪ true
```
