[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-core](../README.md) / isSymbol

# Function: isSymbol()

```ts
function isSymbol(value: unknown): value is symbol;
```

Defined in: [packages/util-core/src/guards/is-symbol.ts:25](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-core/src/guards/is-symbol.ts#L25)

Detects whether `value` is classified as a `Symbol` primitive.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to be identified. |

## Returns

`value is symbol`

`true` if `value` is a symbol; else, `false`.

## Since

3.0.0

## Example

```ts
import { isSymbol } from '@openinf/util-core';

isSymbol('@#$%&!'); // ↪ false

isSymbol(Symbol('foo')); // ↪ true

isSymbol(Symbol.iterator); // ↪ true

isSymbol(Object(Symbol('foo'))); // ↪ false
```
