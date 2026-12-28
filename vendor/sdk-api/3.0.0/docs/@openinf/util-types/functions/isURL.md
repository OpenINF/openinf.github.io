[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / isURL

# Function: isURL()

```ts
function isURL(value: unknown): value is URL;
```

Defined in: [packages/util-types/src/guards/is-url.ts:30](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-types/src/guards/is-url.ts#L30)

Detects whether `value` is a [`URL`](https://mdn.io/API/URL) object. For a string, use
[isURLString](../../util-string/functions/isURLString.md).

What only the constructor can give an object is looked for, so a look-alike is
refused. Where the host has no `URL`, nothing passes.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is URL`

`true` if `value` is a URL object; else, `false`.

## Since

3.0.0

## Example

```ts
import { isURL } from '@openinf/util-types';

isURL(new URL('https://open.inf.is')); // ↪ true

isURL({}); // ↪ false
```
