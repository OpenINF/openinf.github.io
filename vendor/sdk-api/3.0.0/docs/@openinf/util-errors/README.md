[**OpenINF**](../../README.md)

***

[OpenINF](../../packages.md) / @openinf/util-errors

# @openinf/util-errors

Error classes modeled on the ones Node.js core throws, so that a caller can
catch by class rather than by matching a message. Each carries a `code` in the
form Node.js uses. Where Node.js defines that code, it is the same error, except
that `ERR_INVALID_RETURN_PROPERTY_VALUE` and `ERR_INVALID_RETURN_VALUE` here
mean an invalid value, and Node.js uses them for a value of the wrong type.
`ERR_INVALID_ARGS_NUMBER`, `ERR_INVALID_PROPERTY_TYPE`,
`ERR_INVALID_PROPERTY_VALUE`, `ERR_INVALID_RETURN_PROPERTY_TYPE` and
`ERR_INVALID_RETURN_TYPE` are not Node.js codes.

## Installation

```bash
npm install @openinf/util-errors
```

## Usage

```ts
import { MissingOptionError } from '@openinf/util-errors';
import { hasOwn } from '@openinf/util-object';

function configure(options: object): void {
  if (!hasOwn(options, 'scope')) {
    throw new MissingOptionError('scope');
  }
}

try {
  configure({});
} catch (error) {
  error instanceof MissingOptionError; // ↪ true
  (error as MissingOptionError).code; // ↪ 'ERR_MISSING_OPTION'
}
```

## Requirements

TypeScript 6 or newer, which CI type-checks the published declarations with, and
a `module` and `moduleResolution` pair that reads an `exports` map:

- `node16` with `node16`
- `nodenext` with `nodenext`
- `commonjs`, `esnext`, or `preserve` with `bundler`

## Documentation

The API reference for `@openinf/util-errors` and the other OpenINF packages is
on the [OpenINF portal](https://open.inf.is/docs/sdk/), one version per release.

## Fundamental Objects

- [InvalidArgsNumberError](classes/InvalidArgsNumberError.md)
- [InvalidArgTypeError](classes/InvalidArgTypeError.md)
- [InvalidArgValueError](classes/InvalidArgValueError.md)
- [InvalidPropertyTypeError](classes/InvalidPropertyTypeError.md)
- [InvalidPropertyValueError](classes/InvalidPropertyValueError.md)
- [InvalidReturnPropertyTypeError](classes/InvalidReturnPropertyTypeError.md)
- [InvalidReturnPropertyValueError](classes/InvalidReturnPropertyValueError.md)
- [InvalidReturnTypeError](classes/InvalidReturnTypeError.md)
- [InvalidReturnValueError](classes/InvalidReturnValueError.md)
- [MissingArgsError](classes/MissingArgsError.md)
- [MissingOptionError](classes/MissingOptionError.md)
- [OutOfRangeError](classes/OutOfRangeError.md)
- [UnhandledErrorError](classes/UnhandledErrorError.md)
