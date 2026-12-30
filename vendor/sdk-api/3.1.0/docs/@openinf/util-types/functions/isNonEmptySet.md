[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / isNonEmptySet

# Function: isNonEmptySet()

```ts
function isNonEmptySet(value: unknown): value is NonEmptySet;
```

Defined in: [packages/util-types/src/guards/is-non-empty-set.ts:36](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-types/src/guards/is-non-empty-set.ts#L36)

Detects whether `value` is a [`Set`](https://mdn.io/Global_Objects/Set) with
at least one entry in it.

The size is read from the internal slot, whatever the value says it is.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is NonEmptySet`

`true` if `value` is a non-empty Set; else, `false`.

## Since

3.0.0

## Example

```ts
import { isNonEmptySet } from '@openinf/util-types';

isNonEmptySet(new Set(['a'])); // ↪ true

isNonEmptySet(new Set()); // ↪ false
```
