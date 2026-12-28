[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-array](../README.md) / toArray

# Function: toArray()

```ts
function toArray(value: unknown): unknown[];
```

Defined in: [packages/util-array/src/helpers/to-array.ts:20](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-array/src/helpers/to-array.ts#L20)

Wraps a value that is not an array in one.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to potentially convert into an array. |

## Returns

`unknown`[]

`value` itself if it is an array; else, `[value]`.

## Since

3.0.0

## Example

```ts
import { toArray } from '@openinf/util-array';

toArray('one'); // ↪ ['one']
toArray(['already']); // ↪ ['already']
```
