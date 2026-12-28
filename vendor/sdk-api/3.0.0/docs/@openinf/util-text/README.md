[**OpenINF**](../../README.md)

***

[OpenINF](../../packages.md) / @openinf/util-text

# @openinf/util-text

Text helpers for terminals and browser consoles: color, underline, curly quotes,
ellipsis, and Markdown code spans. The styling helpers degrade to plain text
where the terminal or the browser does not support them.

The string guards, such as `isEmptyString` and `isEmail`, are in
[`@openinf/util-string`](https://www.npmjs.com/package/@openinf/util-string).

## Installation

```bash
npm install @openinf/util-text
```

## Usage

```ts
import { blueify, ellipsify } from '@openinf/util-text';

console.log(blueify(ellipsify('Deserializing database tables')));
```

## Styling in a browser

`blueify`, `italicize`, `redden`, `underline`, and `yellow` style text in the
console of Chrome, Edge, and other Chromium browsers. Firefox and Safari do not
support ANSI escapes in theirs, so the text stays plain there.

Use them only for text that goes to the console. The escapes show as stray
characters in a page, and also in a later argument of a console call, so put the
styled text in the first one:

```ts
import { redden } from '@openinf/util-text';

console.log(`Status: ${redden('failed')}`);
```

## Requirements

TypeScript 6 or newer, which CI type-checks the published declarations with, and
a `module` and `moduleResolution` pair that reads an `exports` map:

- `node16` with `node16`
- `nodenext` with `nodenext`
- `commonjs`, `esnext`, or `preserve` with `bundler`

## Documentation

The API reference for `@openinf/util-text` and the other OpenINF packages is on
the [OpenINF portal](https://open.inf.is/docs/sdk/), one version per release.

## Text Processing

- [UnicodeEscapes](type-aliases/UnicodeEscapes.md)
- [UnicodeEscapes](variables/UnicodeEscapes.md)
- [blueify](functions/blueify.md)
- [curlyQuote](functions/curlyQuote.md)
- [ellipsify](functions/ellipsify.md)
- [italicize](functions/italicize.md)
- [mdCodeSpans2html](functions/mdCodeSpans2html.md)
- [redden](functions/redden.md)
- [stringify](functions/stringify.md)
- [underline](functions/underline.md)
- [yellow](functions/yellow.md)
