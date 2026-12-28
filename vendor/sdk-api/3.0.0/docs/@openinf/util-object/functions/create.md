[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / create

# Function: create()

```ts
function create(
  prototype: Record<string, unknown> | null | undefined,
  properties?: Record<string, unknown> | null,
): Record<string, unknown>;
```

Defined in: [packages/util-object/src/helpers/create.ts:28](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-object/src/helpers/create.ts#L28)

Creates an object that inherits from the `prototype` object. If a
`properties` object is given, its own enumerable string keyed properties
are copied onto the created object as [deepAssign](deepAssign.md) copies them:
nested plain objects and arrays are copied rather than shared, and the keys
`__proto__`, `constructor` and `prototype` are skipped.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `prototype` | <code class="sdk-type">Record\<string, unknown\> \| null \| undefined</code> | The object to inherit from. |
| `properties?` | <code class="sdk-type">Record\<string, unknown\> \| null</code> | The properties to assign to the object. |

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
