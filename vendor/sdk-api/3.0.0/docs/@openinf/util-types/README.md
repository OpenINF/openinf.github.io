[**OpenINF**](../../README.md)

***

[OpenINF](../../packages.md) / @openinf/util-types

# @openinf/util-types

Type-related predicates that reach past `typeof`: boxed primitives, typed
arrays, iterators, proxies, module namespace objects, and the other exotic
objects the language gives you no direct way to tell apart.

This package needs nothing but standard JavaScript, so it also runs where there
is no `node:util`. Some exotic types have no portable, non-mutating brand check;
their predicates are best-effort classifiers, not validators for untrusted
objects. See the guarantees below.

## Installation

```bash
npm install @openinf/util-types
```

## Usage

```ts
import { isBoxedPrimitive, isMap } from '@openinf/util-types';

typeof new Map(); // ↪ 'object'
isMap(new Map()); // ↪ true

typeof new String('hi'); // ↪ 'object'
isBoxedPrimitive(new String('hi')); // ↪ true
```

## Brand-check guarantees

The Underscore-derived tag tester uses captured built-in methods and getters
where the language exposes a non-mutating internal-slot check. For example,
`Map.prototype.has` throws if its receiver lacks the map's internal storage,
even when the receiver inherits `Map.prototype` or advertises a `Map` tag. The
predicate catches that exception and returns `false`.

| Types                                                                                                      | Implementation                                                                | Guarantee                                                     |
| ---------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------------- |
| Maps, sets, weak maps, weak sets                                                                           | Captured `has` methods                                                        | Internal-slot check                                           |
| Dates, boxed primitives                                                                                    | Captured `getTime` or `valueOf`                                               | Internal-slot check                                           |
| Regular expressions                                                                                        | Captured `source` getter                                                      | Internal-slot check; does not change `lastIndex`              |
| Data views                                                                                                 | Captured `ArrayBuffer.isView`                                                 | Internal-slot check; accepts detached and out-of-bounds views |
| Buffers                                                                                                    | Captured `byteLength` getter                                                  | Internal-slot check; accepts detached buffers                 |
| Typed arrays                                                                                               | Captured `%TypedArray%` tag getter                                            | Reads the internal element type, not the object's tag         |
| Weak refs, finalization registries, disposable stacks                                                      | Captured `deref`, `unregister`, `disposed`                                    | Internal-slot check; leaves the value as it found it          |
| WebAssembly modules                                                                                        | Captured `WebAssembly.Module.exports`                                         | Host brand check; returns `false` if WebAssembly is absent    |
| Errors                                                                                                     | `Error.isError`, or Node.js's `types.isNativeError`                           | Internal brand check; tag fallback on other older engines     |
| Arguments, promises, async/generator functions and objects, iterators, iterator helpers, module namespaces | Tag, source, and descriptor checks                                            | Best effort, unless the host can say, as described below      |
| Buffer state, raw JSON                                                                                     | Captured `detached`, `resizable` and `growable` getters, and `JSON.isRawJSON` | Internal-slot check; reads state without changing it          |
| Proxies                                                                                                    | The host's `types.isProxy`, or captured `Array.isArray`                       | Any proxy where the host can say; only revoked ones elsewhere |
| Native external values                                                                                     | The host's `types.isExternal`                                                 | `false` where the host cannot say                             |

The internal-slot checks accept values from other realms, including subclasses
and genuine objects with custom tags or overridden methods. They reject proxies
around built-ins: a proxy does not acquire its target's internal slots. They do
not invoke input getters or proxy traps. Intrinsics must be intact when the
package is loaded; this is not a defense against a compromised host environment.

Where the host has `node:util`, as Node.js, Deno and Bun do, its `types` answer
for maps, sets, weak maps, weak sets, dates, boxed primitives, regular
expressions and buffers. They read the same internal slots and give the same
answers, without the cost of the exception that a captured method throws for
every value of another type. They also answer for promises, map and set
iterators, arguments objects, module namespaces, proxies and external values,
and there the answer is certain rather than a best effort, for a look-alike or a
genuine object with a custom tag as well.

On the Node.js 22 line, which has no `Error.isError`, `node:util`'s
`types.isNativeError` asks V8 the same question, reached through
`process.getBuiltinModule` rather than an import, so every supported Node.js
gives the same answer. Other engines without `Error.isError` read the legacy
cross-realm error tag, which only an object with `[[ErrorData]]` reports, and
fall back to local `Error.prototype` ancestry when a custom tag hides it. Forged
prototypes and proxy traps can still fool that fallback.

For the other opaque types, and for all of them where there is no `node:util`,
the Underscore tag fallback reads property descriptors instead of invoking
ordinary tag or method getters. It also checks expected methods and descriptors,
uses captured `Function.prototype.toString` for async/generator function syntax,
and validates the observable invariants of module namespace objects. These
filters reject a plain object that only sets a tag, but a carefully constructed
object or proxy can still pass. `isPromise`, `isGeneratorObject`,
`isAsyncGenerator`, `isIteratorHelper` and the array, string, RegExp string, map
and set iterator guards only ask for the methods their type has, so an object
made with `Object.create` from the real prototype inherits those methods and the
tag, and passes. Thrown proxy traps return `false`. Without a host to ask,
`isProxy` can identify revoked proxies because the standard `IsArray` operation
exposes revocation without invoking user traps; it cannot identify a live proxy.
None of these best-effort checks is a security boundary.

## Why this approach

- [Underscore's tag tester](https://github.com/jashkenas/underscore/blob/master/modules/_tagTester.js)
  supplies the original factory and tag-comparison fallback. The adaptation is
  retained, with stronger checks where standard intrinsics permit them.
- [Lodash](https://github.com/lodash/lodash/blob/4.17.21/lodash.js) uses Node
  helpers when available. Its `getRawTag` fallback temporarily writes
  `Symbol.toStringTag`; that can run setters and cannot unmask a frozen tag.
  This package does not modify inputs to identify them.
- [The `is-map` library](https://github.com/inspect-js/is-map/blob/main/index.js)
  demonstrates receiver checks using captured collection methods.
  [Deno's typed-array predicates](https://github.com/denoland/deno/blob/main/ext/node/polyfills/internal/util/types.ts)
  likewise call the intrinsic typed-array tag getter directly.
- [Endo uses that same typed-array getter technique](https://github.com/endojs/endo/blob/master/packages/pass-style/src/passStyle-helpers.js),
  while
  [SES captures `Reflect.apply` and other intrinsics](https://github.com/endojs/endo/blob/master/packages/ses/src/commons.js)
  so later prototype changes do not redirect calls. This package follows those
  patterns. Endo's promise-kit instead compares a value with
  `Promise.resolve(value)`; that can inspect or assimilate thenables and does
  not accept ordinary promises from unrelated realms, so it is not used here.
- [Bun](https://github.com/oven-sh/bun/blob/main/src/jsc/modules/NodeUtilTypesModule.cpp)
  inspects JavaScriptCore cell types for opaque brands such as proxies.
  [Deno delegates those checks to V8 through its core](https://github.com/denoland/deno_core/blob/main/core/ops_builtin_types.rs),
  rather than solving them with ordinary JavaScript reflection. Reproducing that
  coverage here would require a separately designed native component.

Calling `Promise.prototype.then` would install reactions and consult species;
calling a generator's or iterator's `next` would consume user state. Neither is
an acceptable probe. The opaque checks inspect method descriptors without
calling the methods. Cloning can invoke getters, copy large graphs, and reject
many unrelated types, so a clone failure is not a proxy test either.

WebAssembly does not supply the missing reflection privilege:
[host references are opaque](https://webassembly.github.io/spec/core/exec/runtime.html#values).
Passing a JavaScript object through `externref` does not expose its engine
slots. A WebAssembly wrapper would still need a host-provided brand-check
function.

## Requirements

TypeScript 6 or newer, which CI type-checks the published declarations with, and
a `module` and `moduleResolution` pair that reads an `exports` map:

- `node16` with `node16`
- `nodenext` with `nodenext`
- `commonjs`, `esnext`, or `preserve` with `bundler`

It re-exports `@openinf/util-date`, whose declarations name `Temporal`, and
`@openinf/util-array`, whose declarations name `Float16Array`. TypeScript 6
loads neither by default, so `lib` needs `esnext.temporal`, or all of `esnext`,
and `Float16Array` needs `es2025` or later there, or `@types/node` 24 or later
installed and `node` in `types`.

## Documentation

The API reference for `@openinf/util-types` and the other OpenINF packages is on
the [OpenINF portal](https://open.inf.is/docs/sdk/), one version per release.

## Control Abstraction Objects

- [isArrayIterator](functions/isArrayIterator.md)
- [isAsyncDisposableStack](functions/isAsyncDisposableStack.md)
- [isAsyncFunction](functions/isAsyncFunction.md)
- [isAsyncGenerator](functions/isAsyncGenerator.md)
- [isAsyncGeneratorFunction](functions/isAsyncGeneratorFunction.md)
- [isAsyncIterable](functions/isAsyncIterable.md)
- [isDisposableStack](functions/isDisposableStack.md)
- [isGeneratorFunction](functions/isGeneratorFunction.md)
- [isGeneratorObject](functions/isGeneratorObject.md)
- [isIterable](functions/isIterable.md)
- [isIterator](functions/isIterator.md)
- [isIteratorHelper](functions/isIteratorHelper.md)
- [isPromise](functions/isPromise.md)
- [isRegExpStringIterator](functions/isRegExpStringIterator.md)
- [isStringIterator](functions/isStringIterator.md)

## Data Types and Values

- [AnyConstructor](type-aliases/AnyConstructor.md)
- [AnyFunction](type-aliases/AnyFunction.md)
- [MaybeDefined](type-aliases/MaybeDefined.md)
- [MaybeNull](type-aliases/MaybeNull.md)
- [MaybeNullish](type-aliases/MaybeNullish.md)
- [Narrowable](type-aliases/Narrowable.md)
- [Tag](type-aliases/Tag.md)
- [Tagged](type-aliases/Tagged.md)

## Exotic Objects

- [isArgumentsObject](functions/isArgumentsObject.md)
- [isModuleNamespaceObject](functions/isModuleNamespaceObject.md)

## Fundamental Objects

- [Mapish](interfaces/Mapish.md)
- [isBooleanObject](functions/isBooleanObject.md)
- [isNativeError](functions/isNativeError.md)
- [isSymbolObject](functions/isSymbolObject.md)

## Hosts and Implementations

- [HostInstance](type-aliases/HostInstance.md)
- [isBlob](functions/isBlob.md)
- [isExternal](functions/isExternal.md)
- [isFile](functions/isFile.md)
- [isFormData](functions/isFormData.md)
- [isHTMLElement](functions/isHTMLElement.md)
- [isReadableStream](functions/isReadableStream.md)
- [isURL](functions/isURL.md)
- [isURLSearchParams](functions/isURLSearchParams.md)
- [isWebAssemblyCompiledModule](functions/isWebAssemblyCompiledModule.md)
- [isWritableStream](functions/isWritableStream.md)

## Indexed Collections

- [Arrayish](type-aliases/Arrayish.md)
- [TypedArray](type-aliases/TypedArray.md)
- [isBigInt64Array](functions/isBigInt64Array.md)
- [isBigUint64Array](functions/isBigUint64Array.md)
- [isFloat16Array](functions/isFloat16Array.md)
- [isFloat32Array](functions/isFloat32Array.md)
- [isFloat64Array](functions/isFloat64Array.md)
- [isInt16Array](functions/isInt16Array.md)
- [isInt32Array](functions/isInt32Array.md)
- [isInt8Array](functions/isInt8Array.md)
- [isTypedArray](functions/isTypedArray.md)
- [isUint16Array](functions/isUint16Array.md)
- [isUint32Array](functions/isUint32Array.md)
- [isUint8Array](functions/isUint8Array.md)
- [isUint8ClampedArray](functions/isUint8ClampedArray.md)

## Keyed Collections

- [EmptyMap](type-aliases/EmptyMap.md)
- [EmptySet](type-aliases/EmptySet.md)
- [NonEmptyMap](type-aliases/NonEmptyMap.md)
- [NonEmptySet](type-aliases/NonEmptySet.md)
- [isEmptyMap](functions/isEmptyMap.md)
- [isEmptySet](functions/isEmptySet.md)
- [isMap](functions/isMap.md)
- [isMapIterator](functions/isMapIterator.md)
- [isNonEmptyMap](functions/isNonEmptyMap.md)
- [isNonEmptySet](functions/isNonEmptySet.md)
- [isSet](functions/isSet.md)
- [isSetIterator](functions/isSetIterator.md)
- [isWeakMap](functions/isWeakMap.md)
- [isWeakSet](functions/isWeakSet.md)

## Managing Memory

- [canBeHeldWeakly](functions/canBeHeldWeakly.md)
- [isFinalizationRegistry](functions/isFinalizationRegistry.md)
- [isWeakRef](functions/isWeakRef.md)

## Numbers and Dates

- [isBigIntObject](functions/isBigIntObject.md)
- [isDate](functions/isDate.md)
- [isNumberObject](functions/isNumberObject.md)

## Reflection

- [isProxy](functions/isProxy.md)

## Structured Data

- [JSONValue](type-aliases/JSONValue.md)
- [isAnyArrayBuffer](functions/isAnyArrayBuffer.md)
- [isArrayBuffer](functions/isArrayBuffer.md)
- [isArrayBufferView](functions/isArrayBufferView.md)
- [isDataView](functions/isDataView.md)
- [isDetachedArrayBuffer](functions/isDetachedArrayBuffer.md)
- [isGrowableSharedArrayBuffer](functions/isGrowableSharedArrayBuffer.md)
- [isJSONValue](functions/isJSONValue.md)
- [isRawJSON](functions/isRawJSON.md)
- [isResizableArrayBuffer](functions/isResizableArrayBuffer.md)
- [isSharedArrayBuffer](functions/isSharedArrayBuffer.md)

## Testing and Comparison Operations

- [Comparable](interfaces/Comparable.md)
- [Equatable](interfaces/Equatable.md)
- [HasExpectation](interfaces/HasExpectation.md)
- [ComparisonResult](type-aliases/ComparisonResult.md)
- [Guard](type-aliases/Guard.md)
- [Validator](type-aliases/Validator.md)

## Text Processing

- [isRegExp](functions/isRegExp.md)
- [isStringObject](functions/isStringObject.md)

## Type Conversion

- [BoxedPrimitive](type-aliases/BoxedPrimitive.md)
- [isBoxedPrimitive](functions/isBoxedPrimitive.md)
