[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / isURLSearchParams

# Function: isURLSearchParams()

```ts
function isURLSearchParams(value: unknown): value is URLSearchParams;
```

Defined in: [packages/util-types/src/guards/is-url-search-params.ts:27](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-types/src/guards/is-url-search-params.ts#L27)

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
