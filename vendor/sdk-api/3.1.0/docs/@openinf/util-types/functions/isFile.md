[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / isFile

# Function: isFile()

```ts
function isFile(value: unknown): value is File;
```

Defined in: [packages/util-types/src/guards/is-file.ts:27](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-types/src/guards/is-file.ts#L27)

Detects whether `value` is a [`File`](https://mdn.io/API/File), such as one from a file input or a form.

What only the constructor can give an object is looked for, so a look-alike is
refused. Where the host has no `File`, nothing passes.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is File`

`true` if `value` is a File object; else, `false`.

## Since

3.0.0

## Example

```ts
import { isFile } from '@openinf/util-types';

isFile(new File(['a'], 'a.txt')); // ↪ true

isFile({}); // ↪ false
```
