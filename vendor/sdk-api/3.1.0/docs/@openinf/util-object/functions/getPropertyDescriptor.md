[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / getPropertyDescriptor

# Function: getPropertyDescriptor()

```ts
function getPropertyDescriptor(
  obj: object,
  key: PropertyKey,
): PropertyDescriptor | undefined;
```

Defined in: [packages/util-object/src/helpers/get-property-descriptor.ts:24](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/helpers/get-property-descriptor.ts#L24)

Returns the property descriptor for the own property of `obj` whose key
is `key`, or `undefined` if no such property exists (that is, a property
directly present on the object and not in the object's prototype chain).

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `obj` | `object` | The target object in which to look for the property. |
| `key` | `PropertyKey` | The name of the property to get a property descriptor for. |

## Returns

<code class="sdk-type">PropertyDescriptor \| undefined</code>

The property descriptor object for `key` if `key` exists in `obj`;
else, `undefined`.

## Since

3.0.0

## Example

```ts
import { getPropertyDescriptor } from '@openinf/util-object';

const point = { x: 1 };

getPropertyDescriptor(point, 'x')?.writable; // ↪ true
getPropertyDescriptor(point, 'toString'); // ↪ undefined
```
