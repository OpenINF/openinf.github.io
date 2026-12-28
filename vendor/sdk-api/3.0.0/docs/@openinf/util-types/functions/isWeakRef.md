[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / isWeakRef

# Function: isWeakRef()

```ts
function isWeakRef(value: unknown): value is WeakRef<WeakKey>;
```

Defined in: [packages/util-types/src/guards/is-weak-ref.ts:36](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-types/src/guards/is-weak-ref.ts#L36)

Detects whether `value` is
a [`WeakRef`](https://mdn.io/Global_Objects/WeakRef), which holds a value without keeping it alive, section 26.1 of the specification.

The check asks for the internal slots only `WeakRef` gives an object,
through a probe that leaves the value as it found it, so an object carrying
`Symbol.toStringTag` does not pass. In a runtime without `WeakRef`,
nothing does.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is WeakRef<WeakKey>`

`true` if `value` is a `WeakRef`; else, `false`.

## Since

3.0.0

## Example

```ts
import { isWeakRef } from '@openinf/util-types';

isWeakRef(new WeakRef({})); // ↪ true

isWeakRef({}); // ↪ false
```
