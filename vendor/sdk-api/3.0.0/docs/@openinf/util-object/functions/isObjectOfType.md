[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / isObjectOfType

# Function: isObjectOfType()

```ts
function isObjectOfType<
  T extends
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
    | 'Temporal.Now',
>(type: T): Guard<ObjectOfType<T>>;
```

Defined in: [packages/util-object/src/types.ts:582](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-object/src/types.ts#L582)

Creates a guard that tests whether `getObjectType` reports `type` for a
value.

A failed check can still be an object, so the guard refines to
[ObjectOfType](../type-aliases/ObjectOfType.md) rather than excluding all objects.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> <code class="sdk-type">T extends \| "ArrayBuffer" \| "SharedArrayBuffer" \| "Int8Array" \| "Uint8Array" \| "Uint8ClampedArray" \| "Int16Array" \| "Uint16Array" \| "Int32Array" \| "Uint32Array" \| "Float32Array" \| "Float64Array" \| "Atomics" \| "BigInt" \| "BigInt64Array" \| "BigUint64Array" \| "WeakRef" \| "FinalizationRegistry" \| "Float16Array" \| "Temporal.PlainDate" \| "Temporal.PlainTime" \| "Temporal.PlainDateTime" \| "Temporal.ZonedDateTime" \| "Temporal.Duration" \| "Temporal.Instant" \| "Temporal.PlainYearMonth" \| "Temporal.PlainMonthDay" \| "Array" \| "Arguments" \| "Function" \| "Error" \| "Boolean" \| "Number" \| "String" \| "Date" \| "RegExp" \| "Object" \| "Symbol" \| "Math" \| "String Iterator" \| "RegExp String Iterator" \| "Array Iterator" \| "Map" \| "Map Iterator" \| "Set" \| "Set Iterator" \| "WeakMap" \| "WeakSet" \| "DataView" \| "JSON" \| "Iterator Helper" \| "Iterator" \| "DisposableStack" \| "AsyncDisposableStack" \| "Promise" \| "GeneratorFunction" \| "AsyncGeneratorFunction" \| "Generator" \| "AsyncGenerator" \| "AsyncFunction" \| "Reflect" \| "Module" \| "Temporal" \| "Temporal.Now"</code> |

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `type` | `T` | The type name to test for. |

## Returns

<code class="sdk-type">[Guard](../../util/type-aliases/Guard.md)\<[ObjectOfType](../type-aliases/ObjectOfType.md)\<T\>\></code>

A guard for values of that type.

## Since

3.0.0

## Example

```ts
import { isObjectOfType } from '@openinf/util-object';

const isSetLike = isObjectOfType('Set');

isSetLike(new Set()); // ↪ true
isSetLike([]); // ↪ false
```
