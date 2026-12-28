[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / isAsyncIterable

# Function: isAsyncIterable()

```ts
function isAsyncIterable(value: unknown): boolean;
```

Defined in: [packages/util-types/src/guards/is-async-iterable.ts:34](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-types/src/guards/is-async-iterable.ts#L34)

Detects whether `value` conforms to the
[async iterable protocol](https://mdn.io/Reference/Statements/for-await...of): it has a callable `Symbol.asyncIterator` property, which is what `for await...of` looks for.

This is the shallow question. The method is read but never called, so a
`Symbol.asyncIterator` that returns something other than an async iterator
still passes here and still throws in the loop. Nothing short of calling it
can tell.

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

`true` if `value` is async iterable; else, `false`.

## Since

3.0.0

## Example

```ts
import { isAsyncIterable } from '@openinf/util-types';

isAsyncIterable((async function* () {})()); // ↪ true

isAsyncIterable({}); // ↪ false
```
