[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/gh-file-importer](../README.md) / GetContentData

# Type Alias: GetContentData

```ts
type GetContentData =
  ContentDirectoryEntry[] | ContentFile | ContentSubmodule | ContentSymlink;
```

Defined in: [packages/gh-file-importer/src/index.ts:162](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/gh-file-importer/src/index.ts#L162)

Whatever GitHub's contents API returns: a file, symlink, submodule, or
(when the requested path is a directory) an array of directory entries.

## Since

3.0.0
