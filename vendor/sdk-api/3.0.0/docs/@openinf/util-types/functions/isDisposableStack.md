[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / isDisposableStack

# Function: isDisposableStack()

```ts
function isDisposableStack(value: unknown): boolean;
```

Defined in: [packages/util-types/src/guards/is-disposable-stack.ts:36](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-types/src/guards/is-disposable-stack.ts#L36)

Detects whether `value` is
a [`DisposableStack`](https://mdn.io/Global_Objects/DisposableStack), which disposes of what it holds in reverse order, section 27.3 of the specification.

The check asks for the internal slots only `DisposableStack` gives an object,
through a probe that leaves the value as it found it, so an object carrying
`Symbol.toStringTag` does not pass. In a runtime without `DisposableStack`,
nothing does.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`boolean`

`true` if `value` is a `DisposableStack`; else, `false`.

## Since

3.0.0

## Example

```ts
import { isDisposableStack } from '@openinf/util-types';

isDisposableStack(new DisposableStack()); // ↪ true

isDisposableStack({}); // ↪ false
```
