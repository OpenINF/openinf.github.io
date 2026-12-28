[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/assert](../README.md) / isEquatable

# Function: isEquatable()

```ts
function isEquatable(value: unknown): value is Equatable;
```

Defined in: [packages/assert/src/guards/is-equatable.ts:23](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/assert/src/guards/is-equatable.ts#L23)

Detects whether `value` implements the [Equatable](../../util/interfaces/Equatable.md) interface, i.e.
has an `equals` method.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is Equatable`

`true` if `value` is Equatable; else, `false`.

## Since

3.0.0

## Example

```ts
import { isEquatable } from '@openinf/assert';

isEquatable({ equals: () => true }); // ↪ true

isEquatable({}); // ↪ false
```
