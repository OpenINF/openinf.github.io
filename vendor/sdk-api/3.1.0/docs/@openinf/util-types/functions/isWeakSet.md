[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / isWeakSet

# Function: isWeakSet()

```ts
function isWeakSet(
  value: unknown,
): value is Tagged<WeakSet<WeakKey>, '__WeakSet__'>;
```

Defined in: [packages/util-types/src/guards/is-weak-set.ts:25](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-types/src/guards/is-weak-set.ts#L25)

Detects whether `value` is classified as a
[`WeakSet`](https://mdn.io/Global_Objects/WeakSet).

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is Tagged<WeakSet<WeakKey>, "__WeakSet__">`

`true` if `value` is a `WeakSet`; else, `false`.

## Since

2.0.0

## Example

```ts
import { isWeakSet } from '@openinf/util-types';

isWeakSet(new WeakSet()); // ↪ true
isWeakSet(new Set()); // ↪ false
```
