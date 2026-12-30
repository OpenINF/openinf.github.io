[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util](../README.md) / isObjectOfType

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
    | 'DataView'
    | 'Function'
    | 'Object'
    | 'Symbol'
    | 'String'
    | 'Boolean'
    | 'Number'
    | 'Math'
    | 'Date'
    | 'RegExp'
    | 'Error'
    | 'JSON'
    | 'Promise'
    | 'Map'
    | 'WeakMap'
    | 'Set'
    | 'WeakSet'
    | 'Iterator'
    | 'Reflect'
    | 'DisposableStack'
    | 'AsyncDisposableStack'
    | 'Temporal'
    | 'Arguments'
    | 'String Iterator'
    | 'RegExp String Iterator'
    | 'Array Iterator'
    | 'Map Iterator'
    | 'Set Iterator'
    | 'Iterator Helper'
    | 'GeneratorFunction'
    | 'AsyncGeneratorFunction'
    | 'Generator'
    | 'AsyncGenerator'
    | 'AsyncFunction'
    | 'Module'
    | 'Temporal.Now',
>(type: T): Guard<ObjectOfType<T>>;
```

Defined in: [packages/util-object/src/types.ts:588](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/types.ts#L588)

Creates a guard that tests whether `getObjectType` reports `type` for a
value.

A failed check can still be an object, so the guard refines to
[ObjectOfType](../type-aliases/ObjectOfType.md) rather than excluding all objects.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> <code class="sdk-type">T extends \| "ArrayBuffer" \| "SharedArrayBuffer" \| "Int8Array" \| "Uint8Array" \| "Uint8ClampedArray" \| "Int16Array" \| "Uint16Array" \| "Int32Array" \| "Uint32Array" \| "Float32Array" \| "Float64Array" \| "Atomics" \| "BigInt" \| "BigInt64Array" \| "BigUint64Array" \| "WeakRef" \| "FinalizationRegistry" \| "Float16Array" \| "Temporal.PlainDate" \| "Temporal.PlainTime" \| "Temporal.PlainDateTime" \| "Temporal.ZonedDateTime" \| "Temporal.Duration" \| "Temporal.Instant" \| "Temporal.PlainYearMonth" \| "Temporal.PlainMonthDay" \| "Array" \| "DataView" \| "Function" \| "Object" \| "Symbol" \| "String" \| "Boolean" \| "Number" \| "Math" \| "Date" \| "RegExp" \| "Error" \| "JSON" \| "Promise" \| "Map" \| "WeakMap" \| "Set" \| "WeakSet" \| "Iterator" \| "Reflect" \| "DisposableStack" \| "AsyncDisposableStack" \| "Temporal" \| "Arguments" \| "String Iterator" \| "RegExp String Iterator" \| "Array Iterator" \| "Map Iterator" \| "Set Iterator" \| "Iterator Helper" \| "GeneratorFunction" \| "AsyncGeneratorFunction" \| "Generator" \| "AsyncGenerator" \| "AsyncFunction" \| "Module" \| "Temporal.Now"</code> |

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `type` | `T` | The type name to test for. |

## Returns

<code class="sdk-type">[Guard](../type-aliases/Guard.md)\<[ObjectOfType](../type-aliases/ObjectOfType.md)\<T\>\></code>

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
