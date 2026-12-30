[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / isURL

# Function: isURL()

```ts
function isURL(value: unknown): value is URL;
```

Defined in: [packages/util-types/src/guards/is-url.ts:28](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-types/src/guards/is-url.ts#L28)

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
