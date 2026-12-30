[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/gh-file-importer](../README.md) / GhFileImporterOptions

# Interface: GhFileImporterOptions

Defined in: [packages/gh-file-importer/src/index.ts:51](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/gh-file-importer/src/index.ts#L51)

Options for a new [GhFileImporter](../classes/GhFileImporter.md).

## Since

3.0.0

## Properties

### auth?

```ts
auth?: string;
```

Defined in: [packages/gh-file-importer/src/index.ts:60](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/gh-file-importer/src/index.ts#L60)

A GitHub personal access token. Falls back to `process.env.GITHUB_TOKEN`
when omitted, so unauthenticated callers still get the usual rate-limit
benefit without doing anything -- pass an empty string to force
unauthenticated requests instead.

***

### destDir

```ts
destDir: string;
```

Defined in: [packages/gh-file-importer/src/index.ts:53](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/gh-file-importer/src/index.ts#L53)

Directory that imported files are written into.

***

### log?

```ts
log?: Logger;
```

Defined in: [packages/gh-file-importer/src/index.ts:72](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/gh-file-importer/src/index.ts#L72)

Logger used by this instance, for its requests to GitHub too, which it
logs at the `debug` level. Takes
precedence over [GhFileImporterOptions.logLevel](#loglevel).

***

### logLevel?

```ts
logLevel?: LogLevelName;
```

Defined in: [packages/gh-file-importer/src/index.ts:66](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/gh-file-importer/src/index.ts#L66)

Minimum level the built-in logger emits. Defaults to `'info'`. Ignored
when [GhFileImporterOptions.log](#log) is supplied, since that replaces
the built-in logger outright.
