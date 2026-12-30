[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/gh-file-importer](../README.md) / ContentEntry

# Interface: ContentEntry

Defined in: [packages/gh-file-importer/src/index.ts:92](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/gh-file-importer/src/index.ts#L92)

What every entry from GitHub's contents API carries, whatever its type.

## Since

3.0.0

## Extended by

- [`ContentDirectoryEntry`](ContentDirectoryEntry.md)
- [`ContentFile`](ContentFile.md)
- [`ContentSymlink`](ContentSymlink.md)
- [`ContentSubmodule`](ContentSubmodule.md)

## Properties

### \_links

```ts
_links: object;
```

Defined in: [packages/gh-file-importer/src/index.ts:110](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/gh-file-importer/src/index.ts#L110)

The same addresses, as GitHub repeats them under `_links`.

#### git

```ts
git: string | null;
```

#### html

```ts
html: string | null;
```

#### self

```ts
self: string;
```

***

### download\_url

```ts
download_url: string | null;
```

Defined in: [packages/gh-file-importer/src/index.ts:108](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/gh-file-importer/src/index.ts#L108)

Where the raw file is served; `null` for a directory or a submodule.

***

### git\_url

```ts
git_url: string | null;
```

Defined in: [packages/gh-file-importer/src/index.ts:104](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/gh-file-importer/src/index.ts#L104)

The entry in the Git database API; `null` for a submodule not on GitHub.

***

### html\_url

```ts
html_url: string | null;
```

Defined in: [packages/gh-file-importer/src/index.ts:106](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/gh-file-importer/src/index.ts#L106)

The entry's page on GitHub; `null` for a submodule not on GitHub.

***

### name

```ts
name: string;
```

Defined in: [packages/gh-file-importer/src/index.ts:94](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/gh-file-importer/src/index.ts#L94)

The last segment of the entry's path.

***

### path

```ts
path: string;
```

Defined in: [packages/gh-file-importer/src/index.ts:96](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/gh-file-importer/src/index.ts#L96)

The entry's path from the root of the repository.

***

### sha

```ts
sha: string;
```

Defined in: [packages/gh-file-importer/src/index.ts:98](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/gh-file-importer/src/index.ts#L98)

The Git object ID of the entry.

***

### size

```ts
size: number;
```

Defined in: [packages/gh-file-importer/src/index.ts:100](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/gh-file-importer/src/index.ts#L100)

Size in bytes.

***

### url

```ts
url: string;
```

Defined in: [packages/gh-file-importer/src/index.ts:102](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/gh-file-importer/src/index.ts#L102)

The entry in the contents API.
