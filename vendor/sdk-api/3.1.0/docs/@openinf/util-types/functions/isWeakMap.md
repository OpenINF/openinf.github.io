[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / isWeakMap

# Function: isWeakMap()

```ts
function isWeakMap(
  value: unknown,
): value is Tagged<WeakMap<WeakKey, unknown>, '__WeakMap__'>;
```

Defined in: [packages/util-types/src/guards/is-weak-map.ts:25](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-types/src/guards/is-weak-map.ts#L25)

Detects whether `value` is classified as a
[`WeakMap`](https://mdn.io/Global_Objects/WeakMap).

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is Tagged<WeakMap<WeakKey, unknown>, "__WeakMap__">`

`true` if `value` is a `WeakMap`; else, `false`.

## Since

2.0.0

## Example

```ts
import { isWeakMap } from '@openinf/util-types';

isWeakMap(new WeakMap()); // ↪ true
isWeakMap(new Map()); // ↪ false
```
