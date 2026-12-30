[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-text](../README.md) / curlyQuote

# Function: curlyQuote()

```ts
function curlyQuote(text: string): string;
```

Defined in: [packages/util-text/src/helpers/curly-quote.ts:22](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-text/src/helpers/curly-quote.ts#L22)

Returns the supplied string as curly quoted if Unicode is supported.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `text` | `string` | The string to quote. |

## Returns

`string`

`text` in curly double quotes, or in straight ones where Unicode
is not supported.

## Since

1.0.0

## Example

```ts
import { curlyQuote } from '@openinf/util-text';

console.log(`Unknown option ${curlyQuote('--verbose')}`);
// Unknown option “--verbose”, or "--verbose" where Unicode is not supported
```
