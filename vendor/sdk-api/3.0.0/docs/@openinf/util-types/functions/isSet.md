[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / isSet

# Function: isSet()

```ts
function isSet(value: unknown): value is Set<unknown>;
```

Defined in: [packages/util-types/src/guards/is-set.ts:23](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-types/src/guards/is-set.ts#L23)

Detects whether `value` is classified as a
[`Set`](https://mdn.io/Global_Objects/Set).

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is Set<unknown>`

`true` if `value` is a `Set`; else, `false`.

## Since

2.0.0

## Example

```ts
import { isSet } from '@openinf/util-types';

isSet(new Set([1])); // ↪ true
isSet([1]); // ↪ false
```
