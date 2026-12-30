[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/gh-file-importer](../README.md) / GetContentData

# Type Alias: GetContentData

```ts
type GetContentData =
  ContentDirectoryEntry[] | ContentFile | ContentSubmodule | ContentSymlink;
```

Defined in: [packages/gh-file-importer/src/index.ts:169](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/gh-file-importer/src/index.ts#L169)

Whatever GitHub's contents API returns: a file, symlink, submodule, or
(when the requested path is a directory) an array of directory entries.

## Since

3.0.0
