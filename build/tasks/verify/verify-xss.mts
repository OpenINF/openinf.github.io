/**
 * @file Verify scripts do not mix raw HTML with unencoded input.
 * @author The OpenINF Authors & Friends
 * @license MIT OR Apache-2.0 OR BlueOak-1.0.0
 * @module {type ES6Module} build/tasks/verify/verify-xss
 *
 * Biome has no rule for this, so eslint-plugin-xss runs through oxlint with
 * a config that turns on nothing else. oxlint finds the files itself and
 * skips what .gitignore and the config's ignorePatterns name.
 */

import { exec } from '@openinf/portal/build/utils';

const exitCode = await exec(
  'oxlint --config .oxlintrc.xss.json --deny-warnings'
);

if (exitCode !== 0) process.exitCode = exitCode;
