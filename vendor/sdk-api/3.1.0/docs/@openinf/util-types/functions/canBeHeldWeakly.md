[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / canBeHeldWeakly

# Function: canBeHeldWeakly()

```ts
function canBeHeldWeakly(value: unknown): boolean;
```

Defined in: [packages/util-types/src/guards/can-be-held-weakly.ts:45](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-types/src/guards/can-be-held-weakly.ts#L45)

Detects whether `value` can be held weakly, the CanBeHeldWeakly operation of
section 9.13 of the specification: whether `WeakRef`, `WeakMap`, `WeakSet`
and `FinalizationRegistry` will take it, rather than throwing a `TypeError`.

Every object qualifies, functions among them. So does a symbol, unless it is
one `Symbol.for` put in the global registry, which lives as long as the
realm and so could never be collected. A well-known symbol such as
`Symbol.iterator` is not registered, and does qualify. Nothing else does. In a
runtime that holds only objects weakly, no symbol qualifies.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`boolean`

`true` if `value` can be held weakly; else, `false`.

## Since

3.0.0

## Example

```ts
import { canBeHeldWeakly } from '@openinf/util-types';

canBeHeldWeakly({}); // ↪ true

canBeHeldWeakly(Symbol('unregistered')); // ↪ true

canBeHeldWeakly(Symbol.for('registered')); // ↪ false

canBeHeldWeakly('a string'); // ↪ false
```
