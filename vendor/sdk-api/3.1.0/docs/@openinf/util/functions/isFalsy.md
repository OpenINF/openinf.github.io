[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util](../README.md) / isFalsy

# Function: isFalsy()

```ts
function isFalsy(value: unknown): boolean;
```

Defined in: [packages/util/src/guards/is-falsy.ts:39](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util/src/guards/is-falsy.ts#L39)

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
