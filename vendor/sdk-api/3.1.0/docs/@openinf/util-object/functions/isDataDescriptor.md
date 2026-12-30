[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / isDataDescriptor

# Function: isDataDescriptor()

```ts
function isDataDescriptor(value: unknown): value is DataDescriptor;
```

Defined in: [packages/util-object/src/guards/is-data-descriptor.ts:20](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/guards/is-data-descriptor.ts#L20)

Detects a valid data property descriptor.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is DataDescriptor`

`true` if `value` describes a data property; else, `false`.

## Since

3.0.0

## Example

```ts
import { isDataDescriptor } from '@openinf/util-object';

isDataDescriptor({ value: 1, writable: true }); // ↪ true
isDataDescriptor({ get: () => 1 }); // ↪ false
```
