[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-core](../README.md) / isPropertyKey

# Function: isPropertyKey()

```ts
function isPropertyKey(value: unknown): value is PropertyKey;
```

Defined in: [packages/util-core/src/guards/is-property-key.ts:24](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-core/src/guards/is-property-key.ts#L24)

Detects whether `value` can be the key of a property as it stands: a string, a
number or a symbol. Any other value is turned into a string first.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is PropertyKey`

`true` if `value` is a property key; else, `false`.

## Since

3.0.0

## Example

```ts
import { isPropertyKey } from '@openinf/util-core';

isPropertyKey('a'); // ↪ true

isPropertyKey(0); // ↪ true

isPropertyKey(null); // ↪ false
```
