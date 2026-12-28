[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / isNonEmptyMap

# Function: isNonEmptyMap()

```ts
function isNonEmptyMap(value: unknown): value is NonEmptyMap;
```

Defined in: [packages/util-types/src/guards/is-non-empty-map.ts:36](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-types/src/guards/is-non-empty-map.ts#L36)

Detects whether `value` is a [`Map`](https://mdn.io/Global_Objects/Map) with
at least one entry in it.

The size is read from the internal slot, whatever the value says it is.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is NonEmptyMap`

`true` if `value` is a non-empty Map; else, `false`.

## Since

3.0.0

## Example

```ts
import { isNonEmptyMap } from '@openinf/util-types';

isNonEmptyMap(new Map([['a', 1]])); // ↪ true

isNonEmptyMap(new Map()); // ↪ false
```
