[**OpenINF**](../../README.md)

***

[OpenINF](../../packages.md) / @openinf/util-string

# @openinf/util-string

Guards for ECMAScript strings and regular expressions, following section 22 of
the specification, Text Processing: `isStringObject` for a boxed `String`,
`isRegExp` for a regular expression, and guards for the content of a string,
such as `isEmptyString` and `isStringContaining`.

`isStringObject` and `isRegExp` check the internal slots only the `String` and
`RegExp` constructors give an object, so a look-alike carrying
`Symbol.toStringTag` does not pass. The guard for a string primitive,
`isString`, is in
[`@openinf/util-core`](https://www.npmjs.com/package/@openinf/util-core), the
one package this depends on.

## Installation

```bash
npm install @openinf/util-string
```

## Usage

```ts
import {
  isNumericString,
  isRegExp,
  isStringContaining,
  isURLString,
} from '@openinf/util-string';

isRegExp(/abc/); // ↪ true
isRegExp({ [Symbol.toStringTag]: 'RegExp' }); // ↪ false

const mentionsNode = isStringContaining('Node');
mentionsNode('Node.js'); // ↪ true

isNumericString('1e3'); // ↪ true
isNumericString(''); // ↪ false
isURLString('open.inf.is'); // ↪ false, without a scheme it is relative
```

## Requirements

TypeScript 6 or newer, which CI type-checks the published declarations with, and
a `module` and `moduleResolution` pair that reads an `exports` map:

- `node16` with `node16`
- `nodenext` with `nodenext`
- `commonjs`, `esnext`, or `preserve` with `bundler`

## Documentation

The API reference for `@openinf/util-string` and the other OpenINF packages is
on the [OpenINF portal](https://open.inf.is/docs/sdk/), one version per release.

## Hosts and Implementations

- [URLString](type-aliases/URLString.md)
- [isURLString](functions/isURLString.md)

## Structured Data

- [JSONString](type-aliases/JSONString.md)
- [isJSONString](functions/isJSONString.md)

## Text Processing

- [BlankString](type-aliases/BlankString.md)
- [Email](type-aliases/Email.md)
- [NonBlankString](type-aliases/NonBlankString.md)
- [NonEmptyString](type-aliases/NonEmptyString.md)
- [NumericString](type-aliases/NumericString.md)
- [StringContaining](type-aliases/StringContaining.md)
- [StringNotContaining](type-aliases/StringNotContaining.md)
- [WellFormedString](type-aliases/WellFormedString.md)
- [isBlankString](functions/isBlankString.md)
- [isEmail](functions/isEmail.md)
- [isEmptyString](functions/isEmptyString.md)
- [isNonBlankString](functions/isNonBlankString.md)
- [isNonEmptyString](functions/isNonEmptyString.md)
- [isNumericString](functions/isNumericString.md)
- [isRegExp](functions/isRegExp.md)
- [isStringContaining](functions/isStringContaining.md)
- [isStringNotContaining](functions/isStringNotContaining.md)
- [isStringObject](functions/isStringObject.md)
- [isWellFormedString](functions/isWellFormedString.md)
