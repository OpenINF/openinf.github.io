[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / isAccessorDescriptor

# Function: isAccessorDescriptor()

```ts
function isAccessorDescriptor(value: unknown): value is AccessorDescriptor;
```

Defined in: [packages/util-object/src/guards/is-accessor-descriptor.ts:22](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-object/src/guards/is-accessor-descriptor.ts#L22)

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
