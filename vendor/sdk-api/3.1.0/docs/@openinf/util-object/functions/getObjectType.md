[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / getObjectType

# Function: getObjectType()

```ts
function getObjectType(
  value: unknown,
):
  | 'ArrayBuffer'
  | 'SharedArrayBuffer'
  | 'Int8Array'
  | 'Uint8Array'
  | 'Uint8ClampedArray'
  | 'Int16Array'
  | 'Uint16Array'
  | 'Int32Array'
  | 'Uint32Array'
  | 'Float32Array'
  | 'Float64Array'
  | 'Atomics'
  | 'BigInt'
  | 'BigInt64Array'
  | 'BigUint64Array'
  | 'WeakRef'
  | 'FinalizationRegistry'
  | 'Float16Array'
  | 'Temporal.PlainDate'
  | 'Temporal.PlainTime'
  | 'Temporal.PlainDateTime'
  | 'Temporal.ZonedDateTime'
  | 'Temporal.Duration'
  | 'Temporal.Instant'
  | 'Temporal.PlainYearMonth'
  | 'Temporal.PlainMonthDay'
  | 'Array'
  | 'Arguments'
  | 'Function'
  | 'Error'
  | 'Boolean'
  | 'Number'
  | 'String'
  | 'Date'
  | 'RegExp'
  | 'Object'
  | 'Symbol'
  | 'Math'
  | 'String Iterator'
  | 'RegExp String Iterator'
  | 'Array Iterator'
  | 'Map'
  | 'Map Iterator'
  | 'Set'
  | 'Set Iterator'
  | 'WeakMap'
  | 'WeakSet'
  | 'DataView'
  | 'JSON'
  | 'Iterator Helper'
  | 'Iterator'
  | 'DisposableStack'
  | 'AsyncDisposableStack'
  | 'Promise'
  | 'GeneratorFunction'
  | 'AsyncGeneratorFunction'
  | 'Generator'
  | 'AsyncGenerator'
  | 'AsyncFunction'
  | 'Reflect'
  | 'Module'
  | 'Temporal'
  | 'Temporal.Now'
  | undefined;
```

Defined in: [packages/util-object/src/types.ts:544](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/types.ts#L544)

Gets the tag `Object.prototype.toString` reports for an object, when it is one
of the `objectTypeNames`.

The tag is what the object says it is, not proof of it. Any object can set
`Symbol.toStringTag`, so `getObjectType({ [Symbol.toStringTag]: 'Date' })` is
`'Date'`. To know that a value really is a `Date` or a `Map`, use a guard that
checks the internal slot instead, such as `isDate` or `isMap`.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to inspect. |

## Returns

<code class="sdk-type">\| "ArrayBuffer"
\| "SharedArrayBuffer"
\| "Int8Array"
\| "Uint8Array"
\| "Uint8ClampedArray"
\| "Int16Array"
\| "Uint16Array"
\| "Int32Array"
\| "Uint32Array"
\| "Float32Array"
\| "Float64Array"
\| "Atomics"
\| "BigInt"
\| "BigInt64Array"
\| "BigUint64Array"
\| "WeakRef"
\| "FinalizationRegistry"
\| "Float16Array"
\| "Temporal.PlainDate"
\| "Temporal.PlainTime"
\| "Temporal.PlainDateTime"
\| "Temporal.ZonedDateTime"
\| "Temporal.Duration"
\| "Temporal.Instant"
\| "Temporal.PlainYearMonth"
\| "Temporal.PlainMonthDay"
\| "Array"
\| "Arguments"
\| "Function"
\| "Error"
\| "Boolean"
\| "Number"
\| "String"
\| "Date"
\| "RegExp"
\| "Object"
\| "Symbol"
\| "Math"
\| "String Iterator"
\| "RegExp String Iterator"
\| "Array Iterator"
\| "Map"
\| "Map Iterator"
\| "Set"
\| "Set Iterator"
\| "WeakMap"
\| "WeakSet"
\| "DataView"
\| "JSON"
\| "Iterator Helper"
\| "Iterator"
\| "DisposableStack"
\| "AsyncDisposableStack"
\| "Promise"
\| "GeneratorFunction"
\| "AsyncGeneratorFunction"
\| "Generator"
\| "AsyncGenerator"
\| "AsyncFunction"
\| "Reflect"
\| "Module"
\| "Temporal"
\| "Temporal.Now"
\| undefined</code>

The tag, or `undefined` for a value that is not an object or whose tag
is not one of the `objectTypeNames`.

## Since

3.0.0

## Example

```ts
import { getObjectType } from '@openinf/util-object';

getObjectType(new Map()); // ↪ 'Map'
getObjectType([].values()); // ↪ 'Array Iterator'
getObjectType('text'); // ↪ undefined
```
