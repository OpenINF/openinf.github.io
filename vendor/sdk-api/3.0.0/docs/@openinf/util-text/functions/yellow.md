[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-text](../README.md) / yellow

# Function: yellow()

```ts
function yellow(text: string): string;
```

Defined in: [packages/util-text/src/helpers/yellow.ts:26](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-text/src/helpers/yellow.ts#L26)

Returns the supplied string as yellow colored if ANSI escapes are supported.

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

The yellow colored string, or `text` unchanged.

## Since

1.0.0

## Example

```ts
import { yellow } from '@openinf/util-text';

console.warn(yellow('deprecated'));
// yellow where ANSI escapes are supported; plain `deprecated` elsewhere
```
