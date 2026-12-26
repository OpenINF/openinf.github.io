---
title: Where the SDK Runs
key_point: Which versions of Node.js, browsers and TypeScript the packages need.
description: >-
  Which versions of Node.js, Bun, browsers and TypeScript the OpenINF SDK
  packages need, and which of them need Node.js.
---

## Node.js and Bun

Every package runs on Node.js 22.12 and newer. The tests of each change run on
that version, on the newest release of its line, and on the newest line with
long-term support. Both `import` and `require` work.

Every package also runs in Bun, where the guards give the same answers.

### Quotes in error messages

Error messages put names in curly quotes, as in `The value of “port”`, in a
browser and in a terminal whose locale is UTF-8. On Windows, and under any other
locale, the quotes are straight. Do not compare a whole message in a test.
Compare the `code` of the error, or its class.

## Browsers

Every package except `@openinf/gh-file-importer`, which writes files, can be
bundled for a browser. None of the others imports a Node.js module, so a bundler
needs no polyfill for them.

The packages are published as modern JavaScript, without a build for older
engines. They use `Object.hasOwn`, class fields with a `#`, and
`Array.prototype.at`, which every major browser has had since March 2022. One
guard, `isWellFormedString`, calls `String.prototype.isWellFormed`, which came
to the last of them in October 2023. For an older browser, have your bundler
compile the packages along with your own code, and add the polyfills it needs.

A guard for something newer, such as a `Temporal` type or a disposable stack, is
safe to call where the feature is missing. It answers `false`.

### What a browser cannot say

Some objects cannot be recognized for certain by the language alone. For a few
of them Node.js and Bun answer from inside the engine, and a browser does not:

- **Promises, and the iterators of a `Map` or a `Set`:** in a browser the guard
  goes by the tag and the methods of the object, so one that is built to deceive
  can pass.
- **Proxies:** in a browser `isProxy` only finds one that was revoked, or that
  wraps such a one, and answers `false` for any other.

Generators, and the iterators of arrays and strings, are recognized by their tag
and methods everywhere, so an object that is built to deceive can pass those
guards too. Do not rely on a guard of this kind to keep out an attacker. The
page of each guard in the [API reference](https://open.inf.is/docs/sdk/) says
which kind it is.

## TypeScript

The types need TypeScript 6 or newer. `moduleResolution` has to be one that
reads a package's `exports`, such as `nodenext` with `module` set to `nodenext`,
or `bundler` with `esnext` or `preserve`.

Some packages name types that a project has to load:

- **`@openinf/util-date`, `@openinf/util-types` and `@openinf/util`:**
  `Temporal`, from `esnext.temporal` in `lib`.
- **`@openinf/util-array`, `@openinf/util-types` and `@openinf/util`:**
  `Float16Array`, from `es2025` or later in `lib`, or from version 24 or later
  of `@types/node`, with `node` in `types`.
- **`@openinf/util`:** `Buffer`, from `@types/node`, with `node` in `types`.

`skipLibCheck` is the other way out. It reads those types as `any`, and turns
off the same checks for every other package in the project.
