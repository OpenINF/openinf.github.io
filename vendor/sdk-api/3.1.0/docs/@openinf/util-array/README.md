[**OpenINF**](../../README.md)

***

[OpenINF](../../packages.md) / @openinf/util-array

# @openinf/util-array

Array utilities with no third-party dependencies, following section 23 of the
ECMAScript specification, Indexed Collections: the guard `isArrayLike`, a guard
for each typed array and `isTypedArray` for any of them, and functions for
converting, comparing (`arraysEqual`, `isHomogeneousArray`), searching, and
combining arrays.

## Installation

```bash
npm install @openinf/util-array
```

## Usage

```ts
import { arraysEqual, toArray } from '@openinf/util-array';

toArray(1); // ↪ [1]
arraysEqual([1, 2], [1, 2]); // ↪ true
```

## Requirements

TypeScript 6 or newer, which CI type-checks the published declarations with, and
a `module` and `moduleResolution` pair that reads an `exports` map:

- `node16` with `node16`
- `nodenext` with `nodenext`
- `commonjs`, `esnext`, or `preserve` with `bundler`

The declarations name `Float16Array`, so `lib` needs `es2025` or later, or
`@types/node` 24 or later installed and `node` in `types`. Node.js has
`Float16Array` from release 24; on an earlier one, `isFloat16Array` returns
`false` for everything.

## Documentation

The API reference for `@openinf/util-array` and the other OpenINF packages is on
the [OpenINF portal](https://open.inf.is/docs/sdk/), one version per release.

## Indexed Collections

- [TypedArray](type-aliases/TypedArray.md)
- [arrayOf](functions/arrayOf.md)
- [arraysEqual](functions/arraysEqual.md)
- [assocIndexOf](functions/assocIndexOf.md)
- [contains](functions/contains.md)
- [copyArray](functions/copyArray.md)
- [grep](functions/grep.md)
- [indexInArray](functions/indexInArray.md)
- [isArrayLike](functions/isArrayLike.md)
- [isBigInt64Array](functions/isBigInt64Array.md)
- [isBigUint64Array](functions/isBigUint64Array.md)
- [isEmptyArray](functions/isEmptyArray.md)
- [isFloat16Array](functions/isFloat16Array.md)
- [isFloat32Array](functions/isFloat32Array.md)
- [isFloat64Array](functions/isFloat64Array.md)
- [isHomogeneousArray](functions/isHomogeneousArray.md)
- [isInt16Array](functions/isInt16Array.md)
- [isInt32Array](functions/isInt32Array.md)
- [isInt8Array](functions/isInt8Array.md)
- [isNonEmptyArray](functions/isNonEmptyArray.md)
- [isTypedArray](functions/isTypedArray.md)
- [isUint16Array](functions/isUint16Array.md)
- [isUint32Array](functions/isUint32Array.md)
- [isUint8Array](functions/isUint8Array.md)
- [isUint8ClampedArray](functions/isUint8ClampedArray.md)
- [join](functions/join.md)
- [map](functions/map.md)
- [merge](functions/merge.md)
- [pushIfUnique](functions/pushIfUnique.md)
- [spliceOne](functions/spliceOne.md)
- [toArray](functions/toArray.md)

## Testing and Comparison Operations

- [EqualityComparer](type-aliases/EqualityComparer.md)
- [equateValues](functions/equateValues.md)
