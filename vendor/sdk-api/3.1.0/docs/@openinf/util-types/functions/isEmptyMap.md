[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / isEmptyMap

# Function: isEmptyMap()

```ts
function isEmptyMap(value: unknown): value is EmptyMap;
```

Defined in: [packages/util-types/src/guards/is-empty-map.ts:36](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-types/src/guards/is-empty-map.ts#L36)

Detects whether `value` is a [`Map`](https://mdn.io/Global_Objects/Map) with
no entry in it.

The size is read from the internal slot, whatever the value says it is.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is EmptyMap`

`true` if `value` is an empty Map; else, `false`.

## Since

3.0.0

## Example

```ts
import { isEmptyMap } from '@openinf/util-types';

isEmptyMap(new Map([['a', 1]])); // ↪ false

isEmptyMap(new Map()); // ↪ true
```
