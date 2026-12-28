[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / isMapLike

# Function: isMapLike()

```ts
function isMapLike<T = unknown>(value: unknown): value is Record<string, T>;
```

Defined in: [packages/util-object/src/guards/is-map-like.ts:22](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-object/src/guards/is-map-like.ts#L22)

Detects whether `value` is map-like, i.e. a non-array object whose
properties can be indexed by string.

## Type Parameters

| Type Parameter | Default type |
| ------ | ------ |
| <a id="type-parameter-t"></a> `T` | `unknown` |

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is Record<string, T>`

`true` if `value` is map-like; else, `false`.

## Since

3.0.0

## Example

```ts
import { isMapLike } from '@openinf/util-object';

isMapLike({ a: 1 }); // ↪ true

isMapLike([1, 2, 3]); // ↪ false
```
