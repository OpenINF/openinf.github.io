[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-array](../README.md) / assocIndexOf

# Function: assocIndexOf()

```ts
function assocIndexOf(array: unknown[][], key: PropertyKey): number;
```

Defined in: [packages/util-array/src/helpers/assoc-index-of.ts:26](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-array/src/helpers/assoc-index-of.ts#L26)

Gets the index at which the `key` is found in `array` of key-value pairs.
An entry that is not an array, such as a hole or `null`, matches nothing.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `array` | `unknown`[][] | The array to inspect. |
| `key` | `PropertyKey` | The key to search for. |

## Returns

`number`

Returns the index of the matched value, else `-1`.

## Since

3.0.0

## Example

```ts
import { assocIndexOf } from '@openinf/util-array';

const pairs = [['a', 1], ['b', 2]];

assocIndexOf(pairs, 'b'); // ↪ 1
assocIndexOf(pairs, 'z'); // ↪ -1
```
