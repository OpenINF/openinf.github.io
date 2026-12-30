[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / isEmptySet

# Function: isEmptySet()

```ts
function isEmptySet(value: unknown): value is EmptySet;
```

Defined in: [packages/util-types/src/guards/is-empty-set.ts:36](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-types/src/guards/is-empty-set.ts#L36)

Detects whether `value` is a [`Set`](https://mdn.io/Global_Objects/Set) with
no entry in it.

The size is read from the internal slot, whatever the value says it is.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is EmptySet`

`true` if `value` is an empty Set; else, `false`.

## Since

3.0.0

## Example

```ts
import { isEmptySet } from '@openinf/util-types';

isEmptySet(new Set(['a'])); // ↪ false

isEmptySet(new Set()); // ↪ true
```
