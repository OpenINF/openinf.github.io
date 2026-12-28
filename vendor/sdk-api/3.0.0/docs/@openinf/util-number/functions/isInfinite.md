[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-number](../README.md) / isInfinite

# Function: isInfinite()

```ts
function isInfinite(value: unknown): value is Infinite;
```

Defined in: [packages/util-number/src/guards/is-infinite.ts:31](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-number/src/guards/is-infinite.ts#L31)

Detects whether `value` is
[`Infinity`](https://mdn.io/Global_Objects/Infinity) or `-Infinity`.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is Infinite`

`true` if `value` is Infinity or -Infinity; else, `false`.

## Since

3.0.0

## Example

```ts
import { isInfinite } from '@openinf/util-number';

isInfinite(-Infinity); // ↪ true

isInfinite(Number.MAX_VALUE); // ↪ false

isInfinite('Infinity'); // ↪ false
```
