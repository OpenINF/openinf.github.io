[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / objectTypeNames

# Variable: objectTypeNames

```ts
const objectTypeNames: readonly [
  'Array',
  'Arguments',
  'Function',
  'Error',
  'Boolean',
  'Number',
  'String',
  'Date',
  'RegExp',
  'Object',
  'Symbol',
  'BigInt',
  'Math',
  'String Iterator',
  'RegExp String Iterator',
  'Array Iterator',
  'Int8Array',
  'Uint8Array',
  'Uint8ClampedArray',
  'Int16Array',
  'Uint16Array',
  'Int32Array',
  'Uint32Array',
  'BigInt64Array',
  'BigUint64Array',
  'Float16Array',
  'Float32Array',
  'Float64Array',
  'Map',
  'Map Iterator',
  'Set',
  'Set Iterator',
  'WeakMap',
  'WeakSet',
  'ArrayBuffer',
  'SharedArrayBuffer',
  'DataView',
  'Atomics',
  'JSON',
  'WeakRef',
  'FinalizationRegistry',
  'Iterator Helper',
  'Iterator',
  'DisposableStack',
  'AsyncDisposableStack',
  'Promise',
  'GeneratorFunction',
  'AsyncGeneratorFunction',
  'Generator',
  'AsyncGenerator',
  'AsyncFunction',
  'Reflect',
  'Module',
  'Temporal',
  'Temporal.Now',
  'Temporal.PlainDate',
  'Temporal.PlainTime',
  'Temporal.PlainDateTime',
  'Temporal.ZonedDateTime',
  'Temporal.Duration',
  'Temporal.Instant',
  'Temporal.PlainYearMonth',
  'Temporal.PlainMonthDay',
];
```

Defined in: [packages/util-object/src/types.ts:335](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/types.ts#L335)

The tags `Object.prototype.toString` reports for the objects the ECMAScript
specification defines, which `getObjectType` recognizes.

Section 20.1.3.6 gives an object with one of certain internal slots a tag of
its own, `Array` through `RegExp`, and every other object `Object`, unless it
has a `Symbol.toStringTag` property. The rest are the values the
specification gives that property: on the prototypes of its classes, on its
namespace objects such as `Math`, and, with `Temporal`, on the objects that
proposal added for ES2027.

## Since

3.0.0

## Example

```ts
import { objectTypeNames } from '@openinf/util-object';

objectTypeNames.includes('Promise'); // ↪ true
```
