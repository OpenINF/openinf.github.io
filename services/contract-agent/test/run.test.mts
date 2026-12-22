/**
 * @file Check whom the function answers and what it streams, with a stand-in
 *   gateway.
 * @author The OpenINF Authors & Friends
 * @license MIT OR Apache-2.0 OR BlueOak-1.0.0
 * @module {type ES6Module} services/contract-agent/test/run.test
 */

import assert from 'node:assert/strict';
import { afterEach, describe, it, mock } from 'node:test';

import { allowRun, OPTIONS, POST } from '../api/run.mjs';

const ORIGIN = 'https://open.inf.is';
const TABLE = `| Value | Rule |
| --- | --- |
| \`refund.amount\` | safe integer, positive |`;

let visitors = 0;

/**
 * A request to the function, from a visitor of its own.
 * @param body What to post.
 * @param origin The page's origin.
 * @returns The request.
 */
function post(body: unknown, origin = ORIGIN) {
  visitors += 1;
  return new Request('https://agent.example/api/run', {
    method: 'POST',
    headers: {
      origin,
      'content-type': 'application/json',
      'x-real-ip': `192.0.2.${visitors}`,
      'x-vercel-oidc-token': 'test-token',
    },
    body: JSON.stringify(body),
  });
}

afterEach(() => mock.restoreAll());

describe('the function', () => {
  it('only answers the portal', async () => {
    const preflight = new Request('https://agent.example/api/run', {
      method: 'OPTIONS',
      headers: { origin: 'https://elsewhere.example' },
    });
    assert.equal(OPTIONS(preflight).status, 403);
    const response = await POST(
      post({ table: TABLE, task: 'x' }, 'https://elsewhere.example')
    );
    assert.equal(response.status, 403);
  });

  it('turns away oversized or broken input before spending anything', async () => {
    const fetch = mock.method(globalThis, 'fetch');
    const long = await POST(post({ table: TABLE, task: 'x'.repeat(301) }));
    assert.equal(long.status, 400);
    const bad = await POST(post({ table: '| nope |', task: 'Refund it.' }));
    assert.equal(bad.status, 400);
    const { error } = (await bad.json()) as { error: string };
    assert.match(error, /does not compile/);
    assert.equal(fetch.mock.callCount(), 0);
  });

  it('moves past a model the gateway turns away', async () => {
    const asked: string[] = [];
    mock.method(globalThis, 'fetch', (_url: string, init: RequestInit) => {
      const { model } = JSON.parse(String(init.body)) as { model: string };
      asked.push(model);
      if (asked.length === 1) {
        return Promise.resolve(
          Response.json(
            { error: { type: 'no_providers_available' } },
            { status: 403 }
          )
        );
      }
      return Promise.resolve(
        Response.json({
          choices: [{ message: { role: 'assistant', content: 'No.' } }],
        })
      );
    });
    const response = await POST(post({ table: TABLE, task: 'Refund five.' }));
    const events = (await response.text())
      .trim()
      .split('\n')
      .map((line) => JSON.parse(line));
    assert.equal(asked.length, 2);
    assert.notEqual(asked[0], asked[1]);
    assert.deepEqual(events[0], { type: 'model', model: asked[1] });
    assert.equal(events.at(-1).type, 'done');
  });

  it('streams each attempt as a line of JSON', async () => {
    const replies = [{ amount: 0 }, { amount: 5 }];
    const fetch = mock.method(globalThis, 'fetch', () => {
      const args = replies.shift();
      return Promise.resolve(
        Response.json({
          choices: [
            {
              message: {
                role: 'assistant',
                content: null,
                // biome-ignore lint/style/useNamingConvention: the chat-completions API's name
                tool_calls: [
                  {
                    id: 'c',
                    type: 'function',
                    function: {
                      name: 'refund',
                      arguments: JSON.stringify(args),
                    },
                  },
                ],
              },
            },
          ],
        })
      );
    });

    const response = await POST(
      post({ table: TABLE, task: 'Refund five.', tellRules: false })
    );
    assert.equal(response.headers.get('access-control-allow-origin'), ORIGIN);
    const events = (await response.text())
      .trim()
      .split('\n')
      .map((line) => JSON.parse(line));

    assert.deepEqual(
      events.map((event) => event.type),
      ['model', 'attempt', 'attempt', 'done']
    );
    assert.equal(events[1].problems.length, 1);
    assert.equal(events[3].accepted, true);

    const [url, init] = fetch.mock.calls[0].arguments as [string, RequestInit];
    assert.equal(url, 'https://ai-gateway.vercel.sh/v1/chat/completions');
    assert.equal(
      (init.headers as Record<string, string>).authorization,
      'Bearer test-token'
    );
  });

  it("passes on the gateway's reason for refusing", async () => {
    mock.method(globalThis, 'fetch', () =>
      Promise.resolve(
        Response.json(
          {
            error: {
              type: 'customer_verification_required',
              message: 'Add a payment method.',
            },
          },
          { status: 403 }
        )
      )
    );
    mock.method(console, 'error', () => undefined);
    const response = await POST(post({ table: TABLE, task: 'Refund five.' }));
    const events = (await response.text())
      .trim()
      .split('\n')
      .map((line) => JSON.parse(line));
    assert.deepEqual(events.at(-1), {
      type: 'error',
      message:
        'The model answered 403 (customer_verification_required: Add a payment method.).',
    });
  });

  it('says so when the model runs out of room mid-call', async () => {
    mock.method(globalThis, 'fetch', () =>
      Promise.resolve(
        Response.json({
          choices: [
            {
              // biome-ignore lint/style/useNamingConvention: the chat-completions API's name
              finish_reason: 'length',
              message: { role: 'assistant', content: '' },
            },
          ],
        })
      )
    );
    mock.method(console, 'error', () => undefined);
    const response = await POST(post({ table: TABLE, task: 'Refund five.' }));
    const events = (await response.text())
      .trim()
      .split('\n')
      .map((line) => JSON.parse(line));
    assert.match(events.at(-1).message, /^The model ran out of room/);
  });

  it('reports a gateway failure that gives no reason', async () => {
    mock.method(globalThis, 'fetch', () =>
      Promise.resolve(new Response('', { status: 429 }))
    );
    mock.method(console, 'error', () => undefined);
    const response = await POST(post({ table: TABLE, task: 'Refund five.' }));
    const events = (await response.text())
      .trim()
      .split('\n')
      .map((line) => JSON.parse(line));
    assert.deepEqual(events.at(-1), {
      type: 'error',
      message: 'The model answered 429.',
    });
  });

  it('moves on when the model that answered before is turned away', async () => {
    const asked: string[] = [];
    const answer = () =>
      Response.json({
        choices: [{ message: { role: 'assistant', content: 'No.' } }],
      });
    // Settle on a model first, so the next run starts with it.
    mock.method(globalThis, 'fetch', () => Promise.resolve(answer()));
    await (await POST(post({ table: TABLE, task: 'Refund five.' }))).text();
    mock.restoreAll();
    mock.method(globalThis, 'fetch', (_url: string, init: RequestInit) => {
      const { model } = JSON.parse(String(init.body)) as { model: string };
      asked.push(model);
      return Promise.resolve(
        asked.length === 1 ? new Response('', { status: 403 }) : answer()
      );
    });
    const response = await POST(post({ table: TABLE, task: 'Refund five.' }));
    const events = (await response.text())
      .trim()
      .split('\n')
      .map((line) => JSON.parse(line));
    assert.equal(asked.length, 2);
    assert.notEqual(asked[0], asked[1]);
    assert.deepEqual(events.slice(0, 2), [
      { type: 'model', model: asked[0] },
      { type: 'model', model: asked[1] },
    ]);
    assert.equal(events.at(-1).type, 'done');
  });

  it('ends with an error event when the model is too slow', async () => {
    mock.method(globalThis, 'fetch', () =>
      Promise.reject(new DOMException('timed out', 'TimeoutError'))
    );
    mock.method(console, 'error', () => undefined);
    const response = await POST(post({ table: TABLE, task: 'Refund five.' }));
    const events = (await response.text())
      .trim()
      .split('\n')
      .map((line) => JSON.parse(line));
    assert.deepEqual(events.at(-1), {
      type: 'error',
      message: 'The model took too long; the run stopped.',
    });
  });

  it('spends nothing more once the reader has gone', async () => {
    const fetch = mock.method(globalThis, 'fetch');
    mock.method(console, 'error', () => undefined);
    const gone = new AbortController();
    gone.abort();
    const request = new Request(post({ table: TABLE, task: 'Refund five.' }), {
      signal: gone.signal,
    });
    const response = await POST(request);
    assert.equal(await response.text(), '');
    assert.equal(fetch.mock.callCount(), 0);
  });

  it('slows down one visitor who runs it over and over', () => {
    const now = 1_000_000;
    for (let n = 0; n < 5; n++) assert.ok(allowRun('198.51.100.1', now + n));
    assert.ok(!allowRun('198.51.100.1', now + 5));
    assert.ok(allowRun('198.51.100.1', now + 10 * 60 * 1000 + 1));
  });
});
