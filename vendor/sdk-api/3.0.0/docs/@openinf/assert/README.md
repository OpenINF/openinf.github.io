[**OpenINF**](../../README.md)

***

[OpenINF](../../packages.md) / @openinf/assert

# @openinf/assert

Runtime assertions that throw a descriptive `AssertionError` when an expression,
value, or comparison does not hold, together with the `is*` comparison guards
they are built on.

## Installation

```bash
npm install @openinf/assert
```

## Usage

```ts
import { assert, assertIsDefined } from '@openinf/assert';

const port: number | undefined = Number(process.env['PORT']) || undefined;

assertIsDefined(port, 'PORT must be set');
assert(port > 0, 'PORT must be positive');

// Both narrow, so `port` is a number from here on.
port.toFixed();
```

## Requirements

TypeScript 6 or newer, which CI type-checks the published declarations with, and
a `module` and `moduleResolution` pair that reads an `exports` map:

- `node16` with `node16`
- `nodenext` with `nodenext`
- `commonjs`, `esnext`, or `preserve` with `bundler`

## Documentation

The API reference for `@openinf/assert` and the other OpenINF packages is on the
[OpenINF portal](https://open.inf.is/docs/sdk/), one version per release.

## Fundamental Objects

- [AssertionError](classes/AssertionError.md)
- [AssertionErrorConstructorOptions](interfaces/AssertionErrorConstructorOptions.md)

## Testing and Comparison Operations

- [MatchingString](type-aliases/MatchingString.md)
- [assert](functions/assert.md)
- [Assert](functions/Assert-1.md)
- [assertEqual](functions/assertEqual.md)
- [assertGreaterThanOrEqual](functions/assertGreaterThanOrEqual.md)
- [assertIsDefined](functions/assertIsDefined.md)
- [assertLessThan](functions/assertLessThan.md)
- [assertLessThanOrEqual](functions/assertLessThanOrEqual.md)
- [assertUnreachable](functions/assertUnreachable.md)
- [assertValue](functions/assertValue.md)
- [checkDefined](functions/checkDefined.md)
- [copyError](functions/copyError.md)
- [isComparable](functions/isComparable.md)
- [isDeepEqual](functions/isDeepEqual.md)
- [isDeepEqualTo](functions/isDeepEqualTo.md)
- [isEqualTo](functions/isEqualTo.md)
- [isEquatable](functions/isEquatable.md)
- [isGreaterThan](functions/isGreaterThan.md)
- [isGreaterThanOrEqualTo](functions/isGreaterThanOrEqualTo.md)
- [isIdenticalTo](functions/isIdenticalTo.md)
- [isLessThan](functions/isLessThan.md)
- [isLessThanOrEqualTo](functions/isLessThanOrEqualTo.md)
- [isMatch](functions/isMatch.md)
