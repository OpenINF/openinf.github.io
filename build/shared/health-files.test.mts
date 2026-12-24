import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { describe, it } from 'node:test';
import {
  contentHash,
  HEALTH_FILES,
  upstreamOf,
} from '@openinf/portal/build/health-files';

describe('health files', () => {
  it('hashes contents as UTF-8', () => {
    // `printf 'caf\303\251\n' | sha256sum`
    assert.equal(
      contentHash('café\n'),
      '7b49b9e063bd91a4f9252b413261f5557b9c570aa61516989499f64a62dbcdd6'
    );
  });

  it('reads the hash from front matter and nowhere else', () => {
    const hash = 'a'.repeat(64);

    assert.equal(upstreamOf(`---\ntitle: T\nupstream: ${hash}\n---\n`), hash);
    // The way js-yaml writes one that would otherwise read as a number.
    assert.equal(upstreamOf(`---\nupstream: '${hash}'\n---\n`), hash);
    assert.equal(upstreamOf('---\ntitle: T\n---\n'), undefined);
    assert.equal(
      upstreamOf(`---\ntitle: T\n---\n\nupstream: ${hash}\n---\n`),
      undefined
    );
  });

  it('finds the hash in every copy', async () => {
    for (const { copy } of HEALTH_FILES) {
      assert.match(upstreamOf(await readFile(copy, 'utf8')) ?? '', /^\w{64}$/);
    }
  });
});
