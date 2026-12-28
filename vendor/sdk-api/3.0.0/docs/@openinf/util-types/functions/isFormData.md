[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / isFormData

# Function: isFormData()

```ts
function isFormData(value: unknown): value is FormData;
```

Defined in: [packages/util-types/src/guards/is-form-data.ts:29](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-types/src/guards/is-form-data.ts#L29)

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
