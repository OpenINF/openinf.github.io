[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-text](../README.md) / mdCodeSpans2html

# Function: mdCodeSpans2html()

```ts
function mdCodeSpans2html(text: string): string;
```

Defined in: [packages/util-text/src/helpers/md-code-spans-2-html.ts:103](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-text/src/helpers/md-code-spans-2-html.ts#L103)

Processes the supplied string by transforming any Markdown backtick code
spans (beginning and ending with a matching run of backticks) into HTML
code elements.

Opening delimiters respect backslash escapes. Text outside the spans is
preserved, including the escape backslashes themselves.

Backtick runs and their next equal-length run are indexed before rendering,
keeping unmatched fence patterns linear instead of repeatedly scanning the
remaining input.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `text` | `string` | The Markdown text to process. |

## Returns

`string`

The processed text.

## Since

1.1.1

## Example

```ts
import { mdCodeSpans2html } from '@openinf/util-text';

mdCodeSpans2html('Call `run()` once.'); // ↪ 'Call <code>run()</code> once.'
mdCodeSpans2html('`a < b`'); // ↪ '<code>a &lt; b</code>'
```
