[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util](../README.md) / isFalsy

# Function: isFalsy()

```ts
function isFalsy(value: unknown): boolean;
```

Defined in: [packages/util/src/guards/is-falsy.ts:40](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util/src/guards/is-falsy.ts#L40)

Detects whether `value` is classified as
[`Falsy`](https://mdn.io/Glossary/Falsy).

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`boolean`

`true` if `value` is falsy; else, `false`.

## Since

3.0.0

## Example

```ts
import { isFalsy } from '@openinf/util';

isFalsy(false); // ↪ true

isFalsy(''); // ↪ true

isFalsy(new Boolean()); // ↪ false

isFalsy(Number.NaN); // ↪ true
```
