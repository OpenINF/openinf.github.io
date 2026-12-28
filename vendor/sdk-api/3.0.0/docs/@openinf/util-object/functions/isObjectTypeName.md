[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / isObjectTypeName

# Function: isObjectTypeName()

```ts
function isObjectTypeName(
  name: unknown,
): name is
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
  | 'Temporal.Now';
```

Defined in: [packages/util-object/src/types.ts:415](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-object/src/types.ts#L415)

Detects whether `name` is one of the `objectTypeNames`.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `name` | `unknown` | The value to identify. |

## Returns

name is "ArrayBuffer" \| "SharedArrayBuffer" \| "Int8Array" \| "Uint8Array" \| "Uint8ClampedArray" \| "Int16Array" \| "Uint16Array" \| "Int32Array" \| "Uint32Array" \| "Float32Array" \| "Float64Array" \| "Atomics" \| "BigInt" \| "BigInt64Array" \| "BigUint64Array" \| "WeakRef" \| "FinalizationRegistry" \| "Float16Array" \| "Temporal.PlainDate" \| "Temporal.PlainTime" \| "Temporal.PlainDateTime" \| "Temporal.ZonedDateTime" \| "Temporal.Duration" \| "Temporal.Instant" \| "Temporal.PlainYearMonth" \| "Temporal.PlainMonthDay" \| "Array" \| "Arguments" \| "Function" \| "Error" \| "Boolean" \| "Number" \| "String" \| "Date" \| "RegExp" \| "Object" \| "Symbol" \| "Math" \| "String Iterator" \| "RegExp String Iterator" \| "Array Iterator" \| "Map" \| "Map Iterator" \| "Set" \| "Set Iterator" \| "WeakMap" \| "WeakSet" \| "DataView" \| "JSON" \| "Iterator Helper" \| "Iterator" \| "DisposableStack" \| "AsyncDisposableStack" \| "Promise" \| "GeneratorFunction" \| "AsyncGeneratorFunction" \| "Generator" \| "AsyncGenerator" \| "AsyncFunction" \| "Reflect" \| "Module" \| "Temporal" \| "Temporal.Now"

`true` if `name` is an object type name; else, `false`.

## Since

3.0.0

## Example

```ts
import { isObjectTypeName } from '@openinf/util-object';

isObjectTypeName('Map Iterator'); // ↪ true
isObjectTypeName('map'); // ↪ false
```
