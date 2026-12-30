/**
 * @file Regression tests for reading a release out of a changelog.
 * @author The OpenINF Authors & Friends
 * @license MIT OR Apache-2.0 OR BlueOak-1.0.0
 * @module {type ES6Module} build/shared/sdk-changelog.test
 */

import { deepStrictEqual, throws } from 'node:assert/strict';
import { test } from 'node:test';
import { changesIn } from '@openinf/portal/build/sdk-changelog';

const CHANGELOG = `# @openinf/util-text

## 3.1.0

### Minor Changes

- abc1234: Add \`shorten\`.

### Patch Changes

- def5678: Fix two things:

  - the first
  - the second

- Updated dependencies [abc1234]
- Updated dependencies [def5678]
  - @openinf/util-core@3.1.0

## 3.0.0

### Major Changes

- 0123456: First release.
`;

test('reads one release, with the lists inside a change', () => {
  deepStrictEqual(changesIn(CHANGELOG, '3.1.0'), [
    { commit: 'abc1234', text: 'Add `shorten`.' },
    {
      commit: 'def5678',
      text: 'Fix two things:\n\n- the first\n- the second',
    },
  ]);
});

test('reads the last release in the file', () => {
  deepStrictEqual(changesIn(CHANGELOG, '3.0.0'), [
    { commit: '0123456', text: 'First release.' },
  ]);
});

test('finds nothing in a release that only bumped dependencies', () => {
  const bumped =
    '## 3.0.1\n\n### Patch Changes\n\n- Updated dependencies [abc1234]\n' +
    '  - @openinf/util-core@3.0.1\n';

  deepStrictEqual(changesIn(bumped, '3.0.1'), []);
});

test('finds nothing in a release that only changed the version', () => {
  const unchanged = '## 3.0.1\n\nNo changes in this release.\n\n## 3.0.0\n';

  deepStrictEqual(changesIn(unchanged, '3.0.1'), []);
});

test('keeps a change that only opens like a bump', () => {
  const written =
    '## 3.0.1\n\n### Patch Changes\n\n' +
    '- abc1234: Updated dependencies to fix browser support\n\n' +
    '  - Safari\n';

  deepStrictEqual(changesIn(written, '3.0.1'), [
    {
      commit: 'abc1234',
      text: 'Updated dependencies to fix browser support\n\n- Safari',
    },
  ]);
});

test('refuses a release the changelog does not have', () => {
  throws(() => changesIn(CHANGELOG, '3.0'), /has no 3\.0\./);
});

test('refuses a line that belongs to no change', () => {
  throws(
    () => changesIn('## 3.0.0\n\nA stray paragraph.\n', '3.0.0'),
    /Not a line of a change/
  );
});
