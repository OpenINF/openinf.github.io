[**OpenINF**](../../README.md)

***

[OpenINF](../../packages.md) / @openinf/assert

# @openinf/assert

Assertions that narrow a TypeScript type and say in plain words what they
expected, and `isDeepEqual` for comparing two values by what they hold. It runs
in browsers, Node.js and Bun, and brings in no third-party code.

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

### Checking data against a guard

The words in the error come from the guard, so there is no message to write. For
an object, the error also names the parts that are wrong. The guards here come
from `@openinf/util-core`:

```bash
npm install @openinf/util-core
```

```ts
import { assertValue } from '@openinf/assert';
import { hasInterface, isOneOf, isString } from '@openinf/util-core';

const isArticle = hasInterface<{ title: string; state: 'draft' | 'live' }>(
  'Article',
  { title: isString, state: isOneOf('draft', 'live') }
);

const received: unknown = JSON.parse('{ "title": "Hello", "state": "new" }');

try {
  assertValue(isArticle, received, 'article');
  received.title; // a string, as far as TypeScript knows
} catch (error) {
  // Expected “article” to implement 'Article' but received:
  // {"title":"Hello","state":"new"}
  // (“state” has to be one of 'draft', 'live')
}
```

### Comparing two values

`isDeepEqual` compares maps, sets, dates, errors, typed arrays and `Temporal`
objects by what they hold:

```ts
import { isDeepEqual } from '@openinf/assert';

const before = new Map([['queue', ['first', 'second']]]);
const after = new Map([['queue', ['second', 'first']]]);

isDeepEqual(before, structuredClone(before)); // ↪ true
isDeepEqual(before, after); // ↪ false
```

If npm told you that `lodash.isequal` is deprecated,
[this guide](https://open.inf.is/docs/sdk/guides/replacing-lodash-isequal/)
shows how to switch.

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
