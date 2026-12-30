[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / create

# Function: create()

```ts
function create(
  prototype: object | null | undefined,
  properties?: _StringKeyed | null,
): Record<string, unknown>;
```

Defined in: [packages/util-object/src/helpers/create.ts:29](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/helpers/create.ts#L29)

Creates an object that inherits from the `prototype` object. If a
`properties` object is given, its own enumerable string keyed properties
are copied onto the created object as [deepAssign](deepAssign.md) copies them:
nested plain objects and arrays are copied rather than shared, and the keys
`__proto__`, `constructor` and `prototype` are skipped.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `prototype` | <code class="sdk-type">object \| null \| undefined</code> | The object to inherit from. |
| `properties?` | <code class="sdk-type">\_StringKeyed \| null</code> | The properties to assign to the object. |

## Returns

<code class="sdk-type">Record\<string, unknown\></code>

Returns the new object.

## Since

3.0.0

## Example

```ts
import { create } from '@openinf/util-object';

const base = { greet: () => 'hi' };
const made = create(base, { name: 'Ada' });

Object.getPrototypeOf(made) === base; // ↪ true
made['name']; // ↪ 'Ada'
```
