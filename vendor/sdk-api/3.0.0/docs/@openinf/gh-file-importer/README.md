[**OpenINF**](../../README.md)

***

[OpenINF](../../packages.md) / @openinf/gh-file-importer

# @openinf/gh-file-importer

Fetches arbitrary files from remote GitHub repositories and writes them into a
local directory.

## Installation

```bash
npm install @openinf/gh-file-importer
```

## Usage

Every option is optional except `destDir`, which is where fetched files are
written. A path with `..` or a symbolic link that leads out is refused. On Linux
with `/proc` mounted, the file actually opened is checked as well before
anything is truncated or written, so a directory swapped for a link mid-import
is caught too. Such a swap can still leave new, empty directories and a new,
empty file where the link led, because they are created before the check, but no
existing file outside `destDir` is emptied or written. Node.js cannot create
them relative to an open directory, so nothing can rule that out, and elsewhere
the check after opening is not possible either: use a `destDir` that nobody less
trusted than you can change while an import runs.

```ts
import { GhFileImporter } from '@openinf/gh-file-importer';

const ghFileImporter = new GhFileImporter({ destDir: './tmp' });

await ghFileImporter.importFile({
  owner: 'tc39',
  repo: 'proposals',
  path: 'README.md',
});
```

To avoid exceeding the GitHub API rate limit, set a `GITHUB_TOKEN` environment
variable containing a
[personal access token](https://docs.github.com/en/github/authenticating-to-github/creating-a-personal-access-token).

When GitHub answers with an error, the importer throws a `GhRequestError` with
GitHub's message and the HTTP `status`.

## Logging

The built-in logger writes to the console. `logLevel` sets the lowest level it
emits, one of `trace`, `debug`, `info`, `warn`, `error`, or `fatal`, and
defaults to `info`.

```ts
import { GhFileImporter } from '@openinf/gh-file-importer';

const ghFileImporter = new GhFileImporter({
  destDir: './tmp',
  logLevel: 'debug',
});
```

To send logging somewhere else, pass a `log` implementing all six levels. It
replaces the built-in logger, so `logLevel` no longer applies, and requests to
GitHub are logged through it too, at the `debug` level.

```ts
import { GhFileImporter, type Logger } from '@openinf/gh-file-importer';

const log: Logger = {
  trace: () => {},
  debug: () => {},
  info: () => {},
  warn: console.warn,
  error: console.error,
  fatal: console.error,
};

const ghFileImporter = new GhFileImporter({ destDir: './tmp', log });
```

## Requirements

TypeScript 6 or newer, which CI type-checks the published declarations with, and
a `module` and `moduleResolution` pair that reads an `exports` map:

- `node16` with `node16`
- `nodenext` with `nodenext`
- `commonjs`, `esnext`, or `preserve` with `bundler`

## Documentation

The API reference for `@openinf/gh-file-importer` and the other OpenINF packages
is on the [OpenINF portal](https://open.inf.is/docs/sdk/), one version per
release.

## Hosts and Implementations

- [GhFileImporter](classes/GhFileImporter.md)
- [GhRequestError](classes/GhRequestError.md)
- [ContentDirectoryEntry](interfaces/ContentDirectoryEntry.md)
- [ContentEntry](interfaces/ContentEntry.md)
- [ContentFile](interfaces/ContentFile.md)
- [ContentSubmodule](interfaces/ContentSubmodule.md)
- [ContentSymlink](interfaces/ContentSymlink.md)
- [GhFileImporterOptions](interfaces/GhFileImporterOptions.md)
- [RepoLocation](interfaces/RepoLocation.md)
- [GetContentData](type-aliases/GetContentData.md)
- [Logger](type-aliases/Logger.md)
- [LogLevelName](type-aliases/LogLevelName.md)
- [isContentFile](functions/isContentFile.md)
