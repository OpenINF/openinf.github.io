[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-text](../README.md) / blueify

# Function: blueify()

```ts
function blueify(text: string): string;
```

Defined in: [packages/util-text/src/helpers/blueify.ts:26](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-text/src/helpers/blueify.ts#L26)

Returns the supplied string as blue colored if ANSI escapes are supported.

Use it for text that goes to a terminal or a browser console. Chromium
browsers get ANSI escapes, which show as stray characters in a page. Their
console applies them in the first argument of a call, or in one that a `%s`
there stands for.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `text` | `string` | The string to colorize. |

## Returns

`string`

The blue colored string, or `text` unchanged.

## Since

1.0.0

## Example

```ts
import { blueify } from '@openinf/util-text';

console.log(blueify('info'));
// blue where ANSI escapes are supported; plain `info` elsewhere
```
