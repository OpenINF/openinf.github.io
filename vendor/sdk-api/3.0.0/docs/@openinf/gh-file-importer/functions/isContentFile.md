[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/gh-file-importer](../README.md) / isContentFile

# Function: isContentFile()

```ts
function isContentFile(data: GetContentData): data is ContentFile;
```

Defined in: [packages/gh-file-importer/src/index.ts:191](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/gh-file-importer/src/index.ts#L191)

Narrows a [GetContentData](../type-aliases/GetContentData.md) value to a single file entry.

GitHub follows a symlink to a file in the same repository and returns that
file, so only a symlink to anything else is reported as a symlink.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `data` | [`GetContentData`](../type-aliases/GetContentData.md) | The value returned by [GhFileImporter.fetchContent](../classes/GhFileImporter.md#fetchcontent). |

## Returns

`data is ContentFile`

`true` when `data` describes a single file (not a directory
 listing, symlink, or submodule).

## Since

3.0.0

## Example

```ts
import { GhFileImporter, isContentFile } from '@openinf/gh-file-importer';

const importer = new GhFileImporter({ destDir: './tmp' });
const data = await importer.fetchContent({
  owner: 'tc39',
  repo: 'proposals',
  path: 'README.md',
});

if (isContentFile(data)) {
  console.log(data.size); // a single file, not a directory listing
}
```
