[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/gh-file-importer](../README.md) / ContentFile

# Interface: ContentFile

Defined in: [packages/gh-file-importer/src/index.ts:133](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/gh-file-importer/src/index.ts#L133)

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

#### Inherited from

[`ContentEntry`](ContentEntry.md).[`_links`](ContentEntry.md#_links)

***

### content

```ts
content: string;
```

Defined in: [packages/gh-file-importer/src/index.ts:136](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/gh-file-importer/src/index.ts#L136)

The encoded contents, empty when `encoding` is `'none'`.

***

### download\_url

```ts
download_url: string | null;
```

Defined in: [packages/gh-file-importer/src/index.ts:108](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/gh-file-importer/src/index.ts#L108)

Where the raw file is served; `null` for a directory or a submodule.

#### Inherited from

[`ContentEntry`](ContentEntry.md).[`download_url`](ContentEntry.md#download_url)

***

### encoding

```ts
encoding: string;
```

Defined in: [packages/gh-file-importer/src/index.ts:138](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/gh-file-importer/src/index.ts#L138)

`'base64'`, or `'none'` for a file larger than 1 MB.

***

### git\_url

```ts
git_url: string | null;
```

Defined in: [packages/gh-file-importer/src/index.ts:104](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/gh-file-importer/src/index.ts#L104)

The entry in the Git database API; `null` for a submodule not on GitHub.

#### Inherited from

[`ContentEntry`](ContentEntry.md).[`git_url`](ContentEntry.md#git_url)

***

### html\_url

```ts
html_url: string | null;
```

Defined in: [packages/gh-file-importer/src/index.ts:106](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/gh-file-importer/src/index.ts#L106)

The entry's page on GitHub; `null` for a submodule not on GitHub.

#### Inherited from

[`ContentEntry`](ContentEntry.md).[`html_url`](ContentEntry.md#html_url)

***

### name

```ts
name: string;
```

Defined in: [packages/gh-file-importer/src/index.ts:94](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/gh-file-importer/src/index.ts#L94)

The last segment of the entry's path.

#### Inherited from

[`ContentEntry`](ContentEntry.md).[`name`](ContentEntry.md#name)

***

### path

```ts
path: string;
```

Defined in: [packages/gh-file-importer/src/index.ts:96](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/gh-file-importer/src/index.ts#L96)

The entry's path from the root of the repository.

#### Inherited from

[`ContentEntry`](ContentEntry.md).[`path`](ContentEntry.md#path)

***

### sha

```ts
sha: string;
```

Defined in: [packages/gh-file-importer/src/index.ts:98](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/gh-file-importer/src/index.ts#L98)

The Git object ID of the entry.

#### Inherited from

[`ContentEntry`](ContentEntry.md).[`sha`](ContentEntry.md#sha)

***

### size

```ts
size: number;
```

Defined in: [packages/gh-file-importer/src/index.ts:100](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/gh-file-importer/src/index.ts#L100)

Size in bytes.

#### Inherited from

[`ContentEntry`](ContentEntry.md).[`size`](ContentEntry.md#size)

***

### type

```ts
type: 'file';
```

Defined in: [packages/gh-file-importer/src/index.ts:134](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/gh-file-importer/src/index.ts#L134)

***

### url

```ts
url: string;
```

Defined in: [packages/gh-file-importer/src/index.ts:102](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/gh-file-importer/src/index.ts#L102)

The entry in the contents API.

#### Inherited from

[`ContentEntry`](ContentEntry.md).[`url`](ContentEntry.md#url)
