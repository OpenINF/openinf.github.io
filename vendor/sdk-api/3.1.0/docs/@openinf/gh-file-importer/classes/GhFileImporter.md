[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/gh-file-importer](../README.md) / GhFileImporter

# Class: GhFileImporter

Defined in: [packages/gh-file-importer/src/index.ts:667](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/gh-file-importer/src/index.ts#L667)

Fetches files from GitHub repositories and writes them to a local
directory.

## Since

1.0.0

## Example

```ts
import { GhFileImporter } from '@openinf/gh-file-importer';

const importer = new GhFileImporter({ destDir: './tmp' });

await importer.importFile({
  owner: 'tc39',
  repo: 'proposals',
  path: 'README.md',
});
```

## Constructors

### Constructor

```ts
new GhFileImporter(options: GhFileImporterOptions): GhFileImporter;
```

Defined in: [packages/gh-file-importer/src/index.ts:680](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/gh-file-importer/src/index.ts#L680)

Creates an instance of GhFileImporter.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `options` | [`GhFileImporterOptions`](../interfaces/GhFileImporterOptions.md) | The options object. |

#### Returns

`GhFileImporter`

#### Throws

if `options.destDir` is not a string.

#### Throws

if `options.destDir` is an empty
 string.

#### Throws

if `options.destDir` is omitted.

## Properties

### log

```ts
readonly log: Logger;
```

Defined in: [packages/gh-file-importer/src/index.ts:670](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/gh-file-importer/src/index.ts#L670)

## Methods

### fetchContent()

```ts
fetchContent(location: RepoLocation): Promise<GetContentData>;
```

Defined in: [packages/gh-file-importer/src/index.ts:747](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/gh-file-importer/src/index.ts#L747)

Retrieves the raw contents API response for a repo location: a file,
symlink, submodule, or (when `path` names a directory) an array of
directory entries.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `location` | [`RepoLocation`](../interfaces/RepoLocation.md) | The repo location to fetch. |

#### Returns

<code class="sdk-type">Promise\<[GetContentData](../type-aliases/GetContentData.md)\></code>

The file, symlink, submodule, or directory-listing data GitHub
 returns for `location`.

#### See

[Get repository content](https://docs.github.com/en/rest/repos/contents#get-repository-content) in the GitHub REST API documentation

#### Throws

if `owner`, `repo`, `path`, or `ref` on
 `location` is not a string.

#### Throws

if `owner`, `repo`, `path`, or `ref` on
 `location` is an empty string, or if any but `ref` has a segment that is
 `.` or `..`.

#### Throws

if GitHub answers with an error.

***

### fetchFileText()

```ts
fetchFileText(location: RepoLocation & object): Promise<string>;
```

Defined in: [packages/gh-file-importer/src/index.ts:773](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/gh-file-importer/src/index.ts#L773)

Retrieves and decodes a single file's contents as text.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `location` | <code class="sdk-type">[RepoLocation](../interfaces/RepoLocation.md) & object</code> | The repo location to fetch; `path` is required. |

#### Returns

<code class="sdk-type">Promise\<string\></code>

The decoded file contents.

#### Throws

if `owner`, `repo`, `path`, or `ref` on
 `location` is not a string.

#### Throws

if `owner`, `repo`, `path`, or `ref` on
 `location` is an empty string, or if any but `ref` has a segment that is
 `.` or `..`.

#### Throws

if GitHub answers with an error.

#### Throws

if `path` resolves to a directory, a submodule, or a
 symlink that GitHub does not follow, instead of a file.

***

### fetchUrlText()

```ts
fetchUrlText(url: string): Promise<string>;
```

Defined in: [packages/gh-file-importer/src/index.ts:818](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/gh-file-importer/src/index.ts#L818)

Fetches the text contents of an arbitrary URL (not necessarily hosted on
GitHub, and not authenticated).

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `url` | `string` | The URL to fetch. |

#### Returns

<code class="sdk-type">Promise\<string\></code>

The fetched body text.

#### Throws

if `url` is not a string.

#### Throws

if `url` is an empty string.

#### Throws

if the server returns a non-success HTTP status.

***

### importFile()

```ts
importFile(location: RepoLocation & object, destPath?: string): Promise<string>;
```

Defined in: [packages/gh-file-importer/src/index.ts:860](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/gh-file-importer/src/index.ts#L860)

Fetches a single repo file and writes it under `destDir`, preserving
`path`'s directory structure (creating parent directories as needed)
unless `destPath` overrides where it's written.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `location` | <code class="sdk-type">[RepoLocation](../interfaces/RepoLocation.md) & object</code> | The repo location to fetch; `path` is required. |
| `destPath?` | `string` | An optional path (relative to `destDir`) to write to instead of `location.path`. |

#### Returns

<code class="sdk-type">Promise\<string\></code>

The absolute path the file was written to.

#### Throws

if `owner`, `repo`, `path`, or `ref` on
 `location` is not a string.

#### Throws

if `owner`, `repo`, `path`, or `ref` on
 `location` is an empty string, or if any but `ref` has a segment that is
 `.` or `..`.

#### Throws

if GitHub answers with an error.

#### Throws

if `location.path` resolves to a directory, a submodule, or
 a symlink that GitHub does not follow, instead of a file.

***

### importUrl()

```ts
importUrl(url: string, destPath?: string): Promise<string>;
```

Defined in: [packages/gh-file-importer/src/index.ts:881](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/gh-file-importer/src/index.ts#L881)

Fetches an arbitrary URL and writes it under `destDir`.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `url` | `string` | The URL to fetch. |
| `destPath?` | `string` | An optional path (relative to `destDir`) to write to instead of the URL's basename. |

#### Returns

<code class="sdk-type">Promise\<string\></code>

The absolute path the file was written to.

#### Throws

if `url` is not a string.

#### Throws

if `url` is an empty string.
