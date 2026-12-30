---
title: Size and Speed
key_point: What an import adds to a bundle, and what a check costs.
description: >-
  What each part of the OpenINF SDK adds to a bundle, what a check costs, and
  how to measure the size of an import.
---

## What an import adds

Every package is free of side effects and ships ES modules, so a bundler keeps
what you import and drops the rest. These are the sizes in version 3.1.0, each
import by itself, bundled and minified with esbuild and compressed with gzip:

| Import                                      |    Size |
| ------------------------------------------- | ------: |
| `isString` from `@openinf/util-core`        |  0.1 KB |
| `isInteger` from `@openinf/util-number`     |  0.2 KB |
| `clone` from `@openinf/util-object`         |  0.2 KB |
| `omit` from `@openinf/util-object`          |  0.2 KB |
| `isDate` from `@openinf/util-date`          |  0.4 KB |
| `isMap` from `@openinf/util-types`          |  0.4 KB |
| `assert` from `@openinf/assert`             |  0.5 KB |
| `isPlainObject` from `@openinf/util-object` |  1.4 KB |
| `isDeepEqual` from `@openinf/assert`        |  2.3 KB |
| `deepMerge` from `@openinf/util-object`     |  2.3 KB |
| `assertValue` from `@openinf/assert`        |  6.0 KB |
| `validateString` from `@openinf/util`       |  7.1 KB |
| All of `@openinf/util`                      | 14.0 KB |

Two imports together take less than the sum of both, because they share code.

Some of the space goes to certainty. `isDate` and its kind ask an object for its
internal slots, in a way that works in Node.js, in browsers and across realms. A
look-alike that passes a check of its tag does not pass theirs.

Some goes to messages. What throws an error also describes the value it
received, without failing on one that has a broken getter, and `assertValue`
names the parts that did not fit. A guard by itself brings none of that code.

The rest goes to hard cases. `isDeepEqual` and `deepMerge` handle circular
references, and stay in proportion to their input on large ones.

## What a check costs

On a recent server with Node.js 26, a guard for a primitive takes 2 to 6
nanoseconds, and one for a built-in object about 9. `isPlainObject` takes about
50 nanoseconds. Merging two small nested objects takes under half a microsecond,
and comparing them about one and a half.

A check that passes costs no more than its guard. One that throws costs a few
microseconds, most of it for the message and the stack trace. So check arguments
freely, and use a guard instead of an assertion where failing is ordinary.

Node.js and Bun can say what an object is without a detour. A browser cannot, so
there a guard for a built-in object calls one of the object's own methods and
catches the error when it is refused. That takes a few microseconds for a value
of another type. A value of the right type causes no error.

## Measuring an import

To see the size of an import by itself, run this in a project that has the
package installed:

```bash
echo "export { isDate } from '@openinf/util-date'" |
  npx esbuild --bundle --minify --format=esm | gzip --best | wc -c
```

The number is in bytes, and 1,000 of them are 1 KB in the table. If esbuild
reports an error, the number means nothing. An import adds less than this to a
bundle that already has part of the code. To see how much, build your own bundle
with it and without it.
