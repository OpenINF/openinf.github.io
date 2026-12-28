[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / isFinalizationRegistry

# Function: isFinalizationRegistry()

```ts
function isFinalizationRegistry(
  value: unknown,
): value is FinalizationRegistry<unknown>;
```

Defined in: [packages/util-types/src/guards/is-finalization-registry.ts:43](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-types/src/guards/is-finalization-registry.ts#L43)

Detects whether `value` is
a [`FinalizationRegistry`](https://mdn.io/Global_Objects/FinalizationRegistry), which asks to be told when a value is collected, section 26.2 of the specification.

The check asks for the internal slots only `FinalizationRegistry` gives an object,
through a probe that leaves the value as it found it, so an object carrying
`Symbol.toStringTag` does not pass. In a runtime without `FinalizationRegistry`,
nothing does.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is FinalizationRegistry<unknown>`

`true` if `value` is a `FinalizationRegistry`; else, `false`.

## Since

3.0.0

## Example

```ts
import { isFinalizationRegistry } from '@openinf/util-types';

isFinalizationRegistry(new FinalizationRegistry(() => {})); // ↪ true

isFinalizationRegistry({}); // ↪ false
```
