[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / type

# Function: type()

```ts
function type(obj: unknown): string;
```

Defined in: [packages/util-object/src/guards/type.ts:41](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-object/src/guards/type.ts#L41)

Names the kind of value `obj` is, in lower case: a `typeof` result for a
non-null primitive or a function, and for any other object `'array'`,
`'date'`, `'regexp'` or `'error'` when it is one, the primitive's name for a
`Boolean`, `Number`, `String` or `Symbol` wrapper, and `'object'` for
everything else, a `Map` or a `BigInt` wrapper included. Unlike
`typeof null`, which is `'object'`, this function reports null as `'null'`.

Older documentation called this the internal `[[Class]]`, a slot the
language dropped in ES2015. What it reports comes from the internal slots
themselves, through the same checks as the guards, so an object that merely
sets `Symbol.toStringTag` does not change its answer.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `obj` | `unknown` | The value to query. |

## Returns

`string`

The lowercased type name of `obj`.

## Since

3.0.0

## Example

```ts
import { type } from '@openinf/util-object';

type(null); // ↪ 'null'
type([]); // ↪ 'array'
type(new Date()); // ↪ 'date'
type(new Map()); // ↪ 'object'
```
