[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / isAccessorDescriptor

# Function: isAccessorDescriptor()

```ts
function isAccessorDescriptor(value: unknown): value is AccessorDescriptor;
```

Defined in: [packages/util-object/src/guards/is-accessor-descriptor.ts:20](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/guards/is-accessor-descriptor.ts#L20)

Detects a valid accessor property descriptor.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is AccessorDescriptor`

`true` if `value` describes an accessor property; else, `false`.

## Since

3.0.0

## Example

```ts
import { isAccessorDescriptor } from '@openinf/util-object';

isAccessorDescriptor({ get: () => 1, enumerable: true }); // ↪ true
isAccessorDescriptor({ value: 1, writable: true }); // ↪ false
```
