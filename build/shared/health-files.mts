/**
 * @file The community health files this site publishes copies of.
 * @author The OpenINF Authors & Friends
 * @license MIT OR Apache-2.0 OR BlueOak-1.0.0
 * @module {type ES6Module} build/shared/health-files
 *
 * They are written in OpenINF/.github. `compile.siteifyHealthFiles` makes the
 * copies and notes in each one which version it came from; the weekly check
 * reads that note, so it needs nothing but what node ships with.
 */

import { createHash } from 'node:crypto';

/** Each file, and where its copy goes. */
export const HEALTH_FILES = [
  {
    name: 'CODE_OF_CONDUCT.md',
    copy: 'collections/_docs/code-of-conduct.md',
  },
  { name: 'CONTRIBUTING.md', copy: 'collections/_docs/contributing.md' },
  { name: 'SECURITY.md', copy: 'collections/_docs/security.md' },
  { name: 'SUPPORT.md', copy: 'collections/_docs/support.md' },
  { name: 'VISION.md', copy: 'collections/_pages/vision.md' },
] as const;

/**
 * Where GitHub serves the current version of a file.
 * @param {string} name The file's name in OpenINF/.github.
 * @returns {string} Its address.
 */
export const healthFileUrl = (name: string) =>
  `https://raw.githubusercontent.com/OpenINF/.github/HEAD/${name}`;

/**
 * What a copy's note says it was made from.
 * @param {string} text The contents of the file in OpenINF/.github.
 * @returns {string} Their SHA-256, in hex.
 */
export const contentHash = (text: string) =>
  createHash('sha256').update(text).digest('hex');

/**
 * Reads which version a copy was made from.
 * @param {string} copy The copy, front matter included.
 * @returns {string | undefined} The hash, or undefined if it carries none.
 */
export const upstreamOf = (copy: string) =>
  /^upstream: '?(?<hash>[0-9a-f]{64})'?$/m.exec(
    copy.startsWith('---\n') ? copy.slice(0, copy.indexOf('\n---\n', 3)) : ''
  )?.groups?.hash;
