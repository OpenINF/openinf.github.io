[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / isIterable

# Function: isIterable()

```ts
function isIterable(value: unknown): boolean;
```

Defined in: [packages/util-types/src/guards/is-iterable.ts:33](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-types/src/guards/is-iterable.ts#L33)

Detects whether `value` conforms to the
[iterable protocol](https://mdn.io/iteration_protocols#the_iterable_protocol): it has a callable `Symbol.iterator` property, which is what `for...of` and spreading look for.

This is the shallow question. The method is read but never called, so a
`Symbol.iterator` that returns something other than an iterator still passes
here and still throws in the loop. Nothing short of calling it can tell.

A primitive string is iterable, and this says `false` for it, as it does for
every primitive: the question it answers is whether an object offers the
protocol. Reading the property can run a getter the value defines, and a
getter that throws answers `false` rather than throwing.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`boolean`

`true` if `value` is iterable; else, `false`.

## Since

3.0.0

## Example

```ts
import { isIterable } from '@openinf/util-types';

isIterable([1, 2]); // ↪ true

isIterable({}); // ↪ false
```
