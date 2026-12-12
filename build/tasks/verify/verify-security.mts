/**
 * @file Verify scripts avoid code patterns that are known security risks.
 * @author The OpenINF Authors & Friends
 * @license MIT OR Apache-2.0 OR BlueOak-1.0.0
 * @module {type ES6Module} build/tasks/verify/verify-security
 *
 * Patterns that backtrack in polynomial time, input written into a page as
 * markup, code built from strings, and characters that change how source
 * reads on screen. Biome has no rules for most of these, so oxlint runs them
 * with a config that turns on nothing else. oxlint finds the files itself and
 * skips what .gitignore and the config's ignorePatterns name.
 */

import { exec } from '@openinf/portal/build/utils';

const exitCode = await exec(
  'oxlint --config .oxlintrc.security.json --deny-warnings'
);

if (exitCode !== 0) process.exitCode = exitCode;
