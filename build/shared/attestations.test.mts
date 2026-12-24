import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { attestationReader } from '@openinf/portal/build/attestations';

const KNOWN = 'a'.repeat(64);
const SIGNED = 'b'.repeat(64);
const UNSIGNED = 'c'.repeat(64);

/** What a server does with one request. */
type Answer = (url: string, authorized: boolean) => Response;

/** Runs a reader against a pretend GitHub, keeping what it was asked. */
const readerWith = async (answer: Answer, token?: string) => {
  const anonymous: string[] = [];
  const read = await attestationReader({
    repository: 'OpenINF/example',
    knownDigest: KNOWN,
    token,
    request: ((url: string, init: RequestInit) => {
      const authorized = new Headers(init.headers).has('authorization');
      if (!authorized) anonymous.push(url);
      return Promise.resolve(answer(url, authorized));
    }) as typeof fetch,
  });

  return { anonymous, read };
};

/** An answer that lists one attestation. */
const attested = (id: string, link?: string) =>
  Response.json(
    { attestations: [{ bundle: id }] },
    link === undefined ? {} : { headers: { link } }
  );

/** An answer that is only a status. */
const status = (code: number) => new Response('{}', { status: code });

describe('attestationReader', () => {
  it('believes a token that can see the known attestation', async () => {
    // The anonymous limit is spent, as it often is on a hosted runner.
    const { anonymous, read } = await readerWith((url, authorized) => {
      if (!authorized) return status(403);
      return url.includes(UNSIGNED) ? status(404) : attested('one');
    }, 'token');

    assert.deepEqual(await read(UNSIGNED), []);
    assert.deepEqual(await read(SIGNED), [{ bundle: 'one' }]);
    assert.deepEqual(anonymous, []);
  });

  it('asks without a token when the token sees nothing there', async () => {
    const { anonymous, read } = await readerWith((url, authorized) => {
      if (authorized || url.includes(UNSIGNED)) return status(404);
      return attested('one');
    }, 'token');

    assert.deepEqual(await read(SIGNED), [{ bundle: 'one' }]);
    assert.deepEqual(await read(UNSIGNED), []);
    assert.equal(anonymous.length, 2);
  });

  it('never takes a refusal for an empty answer', async () => {
    const { read } = await readerWith(() => status(403), 'token');

    await assert.rejects(read(UNSIGNED), /^Error: 403 /);
  });

  it('asks without a token once it has expired', async () => {
    let expired = false;
    const { read } = await readerWith((_url, authorized) => {
      if (authorized && expired) return status(401);
      return attested('one');
    }, 'token');

    expired = true;
    assert.deepEqual(await read(SIGNED), [{ bundle: 'one' }]);
  });

  it('works with no token', async () => {
    const { read } = await readerWith((url) =>
      url.includes(SIGNED) ? attested('one') : status(404)
    );

    assert.deepEqual(await read(SIGNED), [{ bundle: 'one' }]);
    assert.deepEqual(await read(UNSIGNED), []);
  });

  it('follows every page, and stops at one cut short', async () => {
    const pages = (last: Response) =>
      readerWith((url) =>
        url.endsWith('page=2')
          ? last
          : attested('one', '<https://api.github.com/x?page=2>; rel="next"')
      );

    const whole = await pages(attested('two'));
    assert.deepEqual(await whole.read(SIGNED), [
      { bundle: 'one' },
      { bundle: 'two' },
    ]);

    const cut = await pages(status(404));
    await assert.rejects(cut.read(SIGNED), /^Error: 404 /);
  });
});
