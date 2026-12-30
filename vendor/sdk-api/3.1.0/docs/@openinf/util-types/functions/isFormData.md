[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / isFormData

# Function: isFormData()

```ts
function isFormData(value: unknown): value is FormData;
```

Defined in: [packages/util-types/src/guards/is-form-data.ts:27](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-types/src/guards/is-form-data.ts#L27)

Detects whether `value` is a [`FormData`](https://mdn.io/API/FormData).

What only the constructor can give an object is looked for, so a look-alike is
refused. Where the host has no `FormData`, nothing passes.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is FormData`

`true` if `value` is a FormData object; else, `false`.

## Since

3.0.0

## Example

```ts
import { isFormData } from '@openinf/util-types';

isFormData(new FormData()); // ↪ true

isFormData({}); // ↪ false
```
