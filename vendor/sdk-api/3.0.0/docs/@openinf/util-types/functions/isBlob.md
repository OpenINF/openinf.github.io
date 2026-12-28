[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / isBlob

# Function: isBlob()

```ts
function isBlob(value: unknown): value is Blob;
```

Defined in: [packages/util-types/src/guards/is-blob.ts:29](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-types/src/guards/is-blob.ts#L29)

Detects whether `value` is a [`Blob`](https://mdn.io/API/Blob). A `File` is one too.

What only the constructor can give an object is looked for, so a look-alike is
refused. Where the host has no `Blob`, nothing passes.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is Blob`

`true` if `value` is a Blob object; else, `false`.

## Since

3.0.0

## Example

```ts
import { isBlob } from '@openinf/util-types';

isBlob(new Blob(['a'])); // ↪ true

isBlob({}); // ↪ false
```
