/**
 * @file Bring one SDK release's changelog here, for its post to show.
 * @author The OpenINF Authors & Friends
 * @license MIT OR Apache-2.0 OR BlueOak-1.0.0
 * @module {type ES6Module} build/tasks/import-sdk-changelog
 *
 * Every package in the SDK keeps a changelog of its own. This gathers what
 * one release says in all of them into `_data/sdkChangelogs.json`, which
 * `sdk-changelog.liquid` puts at the end of a post that names the release in its
 * `sdk_release`.
 *
 * The result is committed rather than fetched by the build, so a build needs
 * no network for it and a post keeps the words it was published with.
 *
 * Outside `verify/` because it writes, and because it reaches the network.
 *
 * Usage: node build/tasks/import-sdk-changelog.mts <version> [--from <dir>]
 *
 * `--from` reads a checkout of the SDK where `pnpm run version-packages` has
 * run, for writing a post before the release is tagged.
 */

import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { type Change, changesIn } from '@openinf/portal/build/sdk-changelog';
import packages from '../../_data/sdkPackages.mjs';

const DATA = '_data/sdkChangelogs.json';
const RAW = 'https://raw.githubusercontent.com/OpenINF/sdk';

/** How long to wait on GitHub before giving up, in milliseconds. */
const TIMEOUT = 30_000;

/** What each release changed, by version and then by package. */
type Changelogs = Record<string, { name: string; changes: Change[] }[]>;

const { positionals, values } = parseArgs({
  allowPositionals: true,
  options: { from: { type: 'string' } },
});
const [version] = positionals;

if (version === undefined || !/^\d+\.\d+\.\d+$/.test(version)) {
  console.error('Usage: import-sdk-changelog.mts <version> [--from <dir>]');
  process.exit(1);
}

/** Reads a package's changelog, as released or from a checkout. */
async function changelogOf(name: string) {
  if (values.from !== undefined) {
    return readFile(join(values.from, 'packages', name, 'CHANGELOG.md'), {
      encoding: 'utf8',
    });
  }

  const tag = encodeURIComponent(`@openinf/${name}@${version}`);
  const url = `${RAW}/${tag}/packages/${name}/CHANGELOG.md`;
  const response = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT) });

  if (!response.ok) throw new Error(`${url} answered ${response.status}`);
  return response.text();
}

const release = await Promise.all(
  packages.map(async ({ name }) => ({
    name,
    changes: changesIn(await changelogOf(name), version),
  }))
);
const changelogs = JSON.parse(await readFile(DATA, 'utf8')) as Changelogs;

changelogs[version] = release.filter(({ changes }) => changes.length > 0);
await writeFile(DATA, `${JSON.stringify(changelogs, null, 2)}\n`);

console.info(
  `Wrote what ${version} changed in ${changelogs[version].length} packages ` +
    `to ${DATA}.`
);
