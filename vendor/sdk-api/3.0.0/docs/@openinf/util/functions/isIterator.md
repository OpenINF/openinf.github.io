[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util](../README.md) / isIterator

# Function: isIterator()

```ts
function isIterator(value: unknown): boolean;
```

Defined in: [packages/util-types/src/guards/is-iterator.ts:26](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-types/src/guards/is-iterator.ts#L26)

Detects whether `value` conforms to the
[iterator protocol](https://mdn.io/iteration_protocols#the_iterator_protocol):
it has a `next` method. An iterator does not have to be iterable; use
[isIterable](../../util-types/functions/isIterable.md) when a `Symbol.iterator` method is also required.
This shallow check does not call `next`, inspect its result, or validate
optional methods, so it returns a boolean without narrowing to `Iterator`.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`boolean`

`true` if `value` is an iterator; else, `false`.

## Since

3.0.0

## Example

```ts
import { isIterator } from '@openinf/util-types';

isIterator([][Symbol.iterator]()); // ↪ true

isIterator([]); // ↪ false
```
