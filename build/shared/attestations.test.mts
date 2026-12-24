import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  attestationReader,
  publishedReader,
} from '@openinf/portal/build/attestations';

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

describe('publishedReader', () => {
  const list = 'https://open.inf.is/receipts/example/';
  const signed = 'd'.repeat(40);
  const signedTwice = '9'.repeat(40);
  const unsigned = 'e'.repeat(40);
  const unlisted = 'f'.repeat(40);
  const page = [signed, signedTwice, unsigned]
    .map((sha) => `<a href=https://github.com/OpenINF/example/commit/${sha}>`)
    .concat(
      // What a commit's subject says is not what the list says.
      `Follow up on /commit/${unlisted} and /receipts/example/${signedTwice}/`,
      `<a href=/receipts/example/${signed}/>read</a>`,
      `<a href=/receipts/example/${signedTwice}/>read all 2</a>`
    )
    .join('');

  /** Runs a reader against a pretend site holding these files. */
  const readerOf = (files: Record<string, Response>) =>
    publishedReader({
      list,
      request: ((url: string) =>
        Promise.resolve(files[url] ?? status(404))) as typeof fetch,
    });

  it('reads every receipt a listed commit has', async () => {
    const read = await readerOf({
      [list]: new Response(page),
      [`${list}${signed}/receipt-1.sigstore.json`]: Response.json('only'),
      [`${list}${signedTwice}/receipt-1.sigstore.json`]: Response.json('one'),
      [`${list}${signedTwice}/receipt-2.sigstore.json`]: Response.json('two'),
    });

    assert.deepEqual(await read(signed, SIGNED), [{ bundle: 'only' }]);
    assert.deepEqual(await read(signedTwice, SIGNED), [
      { bundle: 'one' },
      { bundle: 'two' },
    ]);
  });

  it('tells a commit without a receipt from one not listed yet', async () => {
    const read = await readerOf({ [list]: new Response(page) });

    assert.deepEqual(await read(unsigned, SIGNED), []);
    assert.equal(await read(unlisted, SIGNED), null);
  });

  it('never takes a missing file or a fault for an empty answer', async () => {
    const missing = await readerOf({ [list]: new Response(page) });
    await assert.rejects(missing(signed, SIGNED), /^Error: 404 /);

    const partial = await readerOf({
      [list]: new Response(page),
      [`${list}${signedTwice}/receipt-1.sigstore.json`]: Response.json('one'),
    });
    await assert.rejects(partial(signedTwice, SIGNED), /^Error: 404 /);

    const faulty = await readerOf({
      [list]: new Response(page),
      [`${list}${signed}/receipt-1.sigstore.json`]: status(503),
    });
    await assert.rejects(faulty(signed, SIGNED), /^Error: 503 /);

    await assert.rejects(readerOf({}), /^Error: 404 /);
  });
});
