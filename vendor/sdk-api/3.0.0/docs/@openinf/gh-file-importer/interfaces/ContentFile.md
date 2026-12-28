[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/gh-file-importer](../README.md) / ContentFile

# Interface: ContentFile

Defined in: [packages/gh-file-importer/src/index.ts:126](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/gh-file-importer/src/index.ts#L126)

A single file entry from GitHub's contents API, as narrowed by
[isContentFile](../functions/isContentFile.md).

## Since

3.0.0

## Extends

- [`ContentEntry`](ContentEntry.md)

## Properties

### \_links

```ts
_links: object;
```

Defined in: [packages/gh-file-importer/src/index.ts:103](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/gh-file-importer/src/index.ts#L103)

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

#### Inherited from

[`ContentEntry`](ContentEntry.md).[`_links`](ContentEntry.md#_links)

***

### content

```ts
content: string;
```

Defined in: [packages/gh-file-importer/src/index.ts:129](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/gh-file-importer/src/index.ts#L129)

The encoded contents, empty when `encoding` is `'none'`.

***

### download\_url

```ts
download_url: string | null;
```

Defined in: [packages/gh-file-importer/src/index.ts:101](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/gh-file-importer/src/index.ts#L101)

Where the raw file is served; `null` for a directory or a submodule.

#### Inherited from

[`ContentEntry`](ContentEntry.md).[`download_url`](ContentEntry.md#download_url)

***

### encoding

```ts
encoding: string;
```

Defined in: [packages/gh-file-importer/src/index.ts:131](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/gh-file-importer/src/index.ts#L131)

`'base64'`, or `'none'` for a file larger than 1 MB.

***

### git\_url

```ts
git_url: string | null;
```

Defined in: [packages/gh-file-importer/src/index.ts:97](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/gh-file-importer/src/index.ts#L97)

The entry in the Git database API; `null` for a submodule not on GitHub.

#### Inherited from

[`ContentEntry`](ContentEntry.md).[`git_url`](ContentEntry.md#git_url)

***

### html\_url

```ts
html_url: string | null;
```

Defined in: [packages/gh-file-importer/src/index.ts:99](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/gh-file-importer/src/index.ts#L99)

The entry's page on GitHub; `null` for a submodule not on GitHub.

#### Inherited from

[`ContentEntry`](ContentEntry.md).[`html_url`](ContentEntry.md#html_url)

***

### name

```ts
name: string;
```

Defined in: [packages/gh-file-importer/src/index.ts:87](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/gh-file-importer/src/index.ts#L87)

The last segment of the entry's path.

#### Inherited from

[`ContentEntry`](ContentEntry.md).[`name`](ContentEntry.md#name)

***

### path

```ts
path: string;
```

Defined in: [packages/gh-file-importer/src/index.ts:89](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/gh-file-importer/src/index.ts#L89)

The entry's path from the root of the repository.

#### Inherited from

[`ContentEntry`](ContentEntry.md).[`path`](ContentEntry.md#path)

***

### sha

```ts
sha: string;
```

Defined in: [packages/gh-file-importer/src/index.ts:91](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/gh-file-importer/src/index.ts#L91)

The Git object ID of the entry.

#### Inherited from

[`ContentEntry`](ContentEntry.md).[`sha`](ContentEntry.md#sha)

***

### size

```ts
size: number;
```

Defined in: [packages/gh-file-importer/src/index.ts:93](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/gh-file-importer/src/index.ts#L93)

Size in bytes.

#### Inherited from

[`ContentEntry`](ContentEntry.md).[`size`](ContentEntry.md#size)

***

### type

```ts
type: 'file';
```

Defined in: [packages/gh-file-importer/src/index.ts:127](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/gh-file-importer/src/index.ts#L127)

***

### url

```ts
url: string;
```

Defined in: [packages/gh-file-importer/src/index.ts:95](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/gh-file-importer/src/index.ts#L95)

The entry in the contents API.

#### Inherited from

[`ContentEntry`](ContentEntry.md).[`url`](ContentEntry.md#url)
