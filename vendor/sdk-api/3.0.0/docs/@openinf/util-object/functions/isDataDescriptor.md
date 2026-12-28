[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / isDataDescriptor

# Function: isDataDescriptor()

```ts
function isDataDescriptor(value: unknown): value is DataDescriptor;
```

Defined in: [packages/util-object/src/guards/is-data-descriptor.ts:22](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-object/src/guards/is-data-descriptor.ts#L22)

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
