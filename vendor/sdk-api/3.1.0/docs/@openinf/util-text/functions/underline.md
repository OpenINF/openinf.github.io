[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-text](../README.md) / underline

# Function: underline()

```ts
function underline(text: string): string;
```

Defined in: [packages/util-text/src/helpers/underline.ts:26](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-text/src/helpers/underline.ts#L26)

Returns the supplied string as underlined if ANSI escapes are supported.

Use it for text that goes to a terminal or a browser console. Chromium
browsers get ANSI escapes, which show as stray characters in a page. Their
console applies them in the first argument of a call, or in one that a `%s`
there stands for.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `text` | `string` | The string to underline. |

## Returns

`string`

The underlined string, or `text` unchanged.

## Since

1.0.0

## Example

```ts
import { underline } from '@openinf/util-text';

console.log(underline('Usage'));
// underlined where ANSI escapes are supported; plain `Usage` elsewhere
```
