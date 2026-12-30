[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / isAsyncDisposableStack

# Function: isAsyncDisposableStack()

```ts
function isAsyncDisposableStack(value: unknown): boolean;
```

Defined in: [packages/util-types/src/guards/is-async-disposable-stack.ts:31](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-types/src/guards/is-async-disposable-stack.ts#L31)

Detects whether `value` is
an [`AsyncDisposableStack`](https://mdn.io/Global_Objects/AsyncDisposableStack), the asynchronous counterpart of a `DisposableStack`, section 27.4 of the specification.

The check asks for the internal slots only `AsyncDisposableStack` gives an object,
through a probe that leaves the value as it found it, so an object carrying
`Symbol.toStringTag` does not pass. In a runtime without `AsyncDisposableStack`,
nothing does.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`boolean`

`true` if `value` is an `AsyncDisposableStack`; else, `false`.

## Since

3.0.0

## Example

```ts
import { isAsyncDisposableStack } from '@openinf/util-types';

isAsyncDisposableStack(new AsyncDisposableStack()); // ↪ true

isAsyncDisposableStack({}); // ↪ false
```
