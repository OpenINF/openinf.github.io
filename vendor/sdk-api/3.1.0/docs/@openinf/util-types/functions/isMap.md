[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / isMap

# Function: isMap()

```ts
function isMap(value: unknown): value is Map<unknown, unknown>;
```

Defined in: [packages/util-types/src/guards/is-map.ts:23](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-types/src/guards/is-map.ts#L23)

Detects whether `value` is classified as a
[`Map`](https://mdn.io/Global_Objects/Map).

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is Map<unknown, unknown>`

`true` if `value` is a `Map`; else, `false`.

## Since

2.0.0

## Example

```ts
import { isMap } from '@openinf/util-types';

isMap(new Map()); // ↪ true
isMap(new WeakMap()); // ↪ false
```
