/**
 * @file Reading one release out of the changelogs the SDK publishes.
 * @author The OpenINF Authors & Friends
 * @license MIT OR Apache-2.0 OR BlueOak-1.0.0
 * @module {type ES6Module} build/shared/sdk-changelog
 */

/** One change, as its changeset described it. */
export type Change = {
  /** The commit that added the changeset, abbreviated. */
  commit: string;
  /** What changed, in Markdown. */
  text: string;
};

/** The level Changesets files a change under. */
const LEVEL = /^### (?:Major|Minor|Patch) Changes$/;

/** The first line of a change, and of nothing nested inside one. */
const ENTRY = /^- (?:([0-9a-f]{7,40}): )?(.*)$/;

/**
 * A bump as Changesets writes it, matched whole because a changeset's own words
 * may open the same way.
 */
const BUMP = /^Updated dependencies(?: \[.*\])?(?:\n- @?[^@\s]+@[^@\s]+)*$/;

/** What Changesets writes for a package that only its version changed. */
const NOTHING = 'No changes in this release.';

/**
 * Lists what one release changed in one package.
 *
 * All the packages share a version, so each release bumps every one of them,
 * and Changesets records the bumps of its dependencies as changes. Those are
 * left out: they say nothing the version does not.
 * @param {string} changelog The package's `CHANGELOG.md`.
 * @param {string} version The release to read.
 * @returns {Change[]} Its changes, in the order the changelog gives them.
 * @throws {Error} When the changelog has no such release, or holds a line
 *   Changesets would not have written.
 */
export function changesIn(changelog: string, version: string): Change[] {
  const lines = changelog.split(/\r?\n/);
  const start = lines.indexOf(`## ${version}`);

  if (start === -1) throw new Error(`The changelog has no ${version}.`);

  const end = lines.findIndex(
    (line, index) => index > start && line.startsWith('## ')
  );
  const changes: Change[] = [];

  for (const line of lines.slice(start + 1, end === -1 ? undefined : end)) {
    if (LEVEL.test(line) || line === NOTHING) continue;

    const entry = ENTRY.exec(line);
    const open = changes.at(-1);

    if (entry !== null) {
      changes.push({ commit: entry[1] ?? '', text: entry[2] ?? '' });
    } else if (open !== undefined && /^(?: {2}|\s*$)/.test(line)) {
      open.text += `\n${line.slice(2).trimEnd()}`;
    } else if (line.trim() !== '') {
      throw new Error(`Not a line of a change: ${line}`);
    }
  }

  return changes
    .map(({ commit, text }) => ({ commit, text: text.trim() }))
    .filter(({ text }) => !BUMP.test(text));
}
