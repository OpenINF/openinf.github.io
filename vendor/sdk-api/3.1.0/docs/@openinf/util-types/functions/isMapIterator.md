[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / isMapIterator

# Function: isMapIterator()

```ts
function isMapIterator(value: unknown): boolean;
```

Defined in: [packages/util-types/src/guards/is-map-iterator.ts:32](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-types/src/guards/is-map-iterator.ts#L32)

Detects whether `value` is classified as a
[`Map Iterator`](https://mdn.io/Global_Objects/Map/@@iterator).
Where the host has `node:util`, this asks it, and the answer is certain.
Elsewhere, as in a browser, it is a tag-and-shape heuristic. That avoids
calling ordinary getters, but a carefully constructed object or proxy can
produce false positives, and a genuine one given another
`Symbol.toStringTag` is refused. Do not use it as a security boundary.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`boolean`

`true` if `value` is a `Map Iterator`; else, `false`.

## Since

2.0.0

## Example

```ts
import { isMapIterator } from '@openinf/util-types';

isMapIterator(new Map().entries()); // ↪ true
isMapIterator(new Set().values()); // ↪ false
```
