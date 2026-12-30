[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / isPlainObject

# Function: isPlainObject()

```ts
function isPlainObject(value: unknown): value is PlainObject;
```

Defined in: [packages/util-object/src/guards/is-plain-object.ts:59](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/guards/is-plain-object.ts#L59)

Detects whether `value` is a plain object: an object whose `[[Prototype]]`
is `Object.prototype` or `null`, and which `Object.prototype.toString`
classifies as `Object` by its internal slots.

That classification, in section 20.1.3.6 of the specification, is the
language's own. It sets arrays, functions, arguments objects, Errors, boxed
Booleans, Numbers and Strings, Dates and RegExps apart by the internal slots
they are created with, so replacing one's prototype does not make it plain.
A tag is not a slot, so an object literal that sets `Symbol.toStringTag` is
still plain, and so are namespace objects such as `Math`. A module namespace
object, being exotic, is not.

Other built-in objects, a `Map` for instance, are told apart only by the
`Symbol.toStringTag` of their prototype. One whose prototype has been
replaced with `Object.prototype` is classified as `Object`, and so is plain
here. Proving that an object has no `[[MapData]]`, or any of the other
slots, would take a probe that throws for every kind of built-in, on every
plain object this is asked about.

The type of a class instance and of an object literal can be the same, so a
failed check excludes no type: the guard refines to [PlainObject](../type-aliases/PlainObject.md).

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is PlainObject`

`true` if `value` is a plain object; else, `false`.

## Since

3.0.0

## Example

```ts
import { isPlainObject } from '@openinf/util-object';

class Foo {
  a = 1;
}

isPlainObject(new Foo()); // ↪ false

isPlainObject([1, 2, 3]); // ↪ false

isPlainObject({ 'x': 0, 'y': 0 }); // ↪ true

isPlainObject(Object.create(null)); // ↪ true
```
