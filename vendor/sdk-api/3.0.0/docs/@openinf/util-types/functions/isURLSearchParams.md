[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / isURLSearchParams

# Function: isURLSearchParams()

```ts
function isURLSearchParams(value: unknown): value is URLSearchParams;
```

Defined in: [packages/util-types/src/guards/is-url-search-params.ts:29](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-types/src/guards/is-url-search-params.ts#L29)

Detects whether `value` is a [`URLSearchParams`](https://mdn.io/API/URLSearchParams).

What only the constructor can give an object is looked for, so a look-alike is
refused. Where the host has no `URLSearchParams`, nothing passes.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is URLSearchParams`

`true` if `value` is a URLSearchParams object; else, `false`.

## Since

3.0.0

## Example

```ts
import { isURLSearchParams } from '@openinf/util-types';

isURLSearchParams(new URLSearchParams('a=1')); // ↪ true

isURLSearchParams({}); // ↪ false
```
