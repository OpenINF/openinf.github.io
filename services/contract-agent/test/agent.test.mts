/**
 * @file Check the agent loop behind "Run the agent" with a stand-in model.
 * @author The OpenINF Authors & Friends
 * @license MIT OR Apache-2.0 OR BlueOak-1.0.0
 * @module {type ES6Module} services/contract-agent/test/agent.test
 */

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

// @ts-expect-error -- a vendored, minified bundle with no declarations.
import { fromTable } from '../../../_assets/js/vendor/openinf-contract.min.js';
import {
  argumentSchema,
  instructions,
  MAX_TURNS,
  runAgent,
} from '../lib/agent.mjs';

const TABLE = `| Value | Rule |
| --- | --- |
| \`refund.amount\` | safe integer, positive, at most 5000 |
| \`refund.currency\` | one of: USD, EUR |`;

/**
 * A model that answers with the given messages in turn, and records what it
 * was shown each time.
 * @param replies What it says, turn by turn.
 * @returns The stand-in and what it saw.
 */
function scripted(replies: object[]) {
  const seen: object[][] = [];
  let next = 0;
  return {
    seen,
    complete(messages: object[]) {
      seen.push(structuredClone(messages));
      const reply = replies[next++];
      if (reply === undefined) {
        return Promise.reject(new Error('The script ran out.'));
      }
      return Promise.resolve(reply as never);
    },
  };
}

/**
 * A model message that calls the refund tool.
 * @param args What it sends.
 * @param id The call's id.
 * @returns The message.
 */
function calls(args: unknown, id = 'c1') {
  return {
    role: 'assistant',
    content: null,
    // biome-ignore lint/style/useNamingConvention: the chat-completions API's name
    tool_calls: [
      {
        id,
        type: 'function',
        function: { name: 'refund', arguments: JSON.stringify(args) },
      },
    ],
  };
}

/**
 * Runs the loop to the end.
 * @param complete The stand-in model.
 * @param tellRules Whether the rules go in the instructions.
 * @returns Every event.
 */
async function run(
  complete: (messages: object[], tools?: object[]) => Promise<never>,
  tellRules = true
) {
  const events = [];
  for await (const event of runAgent({
    contract: fromTable('refund', TABLE),
    name: 'refund',
    task: 'Refund $49.99 on order A-1042.',
    tellRules,
    complete,
  })) {
    events.push(event);
  }
  return events;
}

describe('runAgent', () => {
  it('hands broken rules back as sentences and stops once a call passes', async () => {
    const model = scripted([
      calls({ amount: 49.99, currency: 'usd' }),
      calls({ amount: 4999, currency: 'USD' }, 'c2'),
    ]);
    const events = await run(model.complete);

    assert.equal(events.length, 3);
    assert.equal(events[0].type, 'attempt');
    assert.equal(events[0].problems?.length, 2);
    assert.match(events[0].problems?.[0] ?? '', /amount.*safe integer/);
    assert.deepEqual(events[1], {
      type: 'attempt',
      turn: 2,
      sent: { amount: 4999, currency: 'USD' },
      problems: [],
    });
    assert.deepEqual(events[2], { type: 'done', accepted: true });

    const feedback = model.seen[1].at(-1) as { role: string; content: string };
    assert.equal(feedback.role, 'tool');
    assert.match(feedback.content, /^Rejected\. Nothing ran\./);
    assert.ok(feedback.content.includes(events[0].problems?.[1] ?? '?'));
  });

  it('says so when the model stops without a call that passes', async () => {
    const model = scripted([{ role: 'assistant', content: 'I cannot.' }]);
    assert.deepEqual(await run(model.complete), [
      { type: 'done', accepted: false, reply: 'I cannot.' },
    ]);
  });

  it('gives up after its turns run out', async () => {
    const bad = Array.from({ length: MAX_TURNS }, (_, n) =>
      calls({ amount: -1, currency: 'USD' }, `c${n}`)
    );
    const events = await run(scripted(bad).complete);
    assert.equal(events.length, MAX_TURNS + 1);
    assert.deepEqual(events.at(-1), { type: 'done', accepted: false });
  });

  it('treats arguments that are not JSON as a broken call', async () => {
    const model = scripted([
      {
        role: 'assistant',
        // biome-ignore lint/style/useNamingConvention: the chat-completions API's name
        tool_calls: [
          {
            id: 'c1',
            type: 'function',
            function: { name: 'refund', arguments: '{amount:' },
          },
        ],
      },
      calls({ amount: 1, currency: 'EUR' }, 'c2'),
    ]);
    const events = await run(model.complete);
    assert.deepEqual(events[0].problems, [
      'The arguments were not valid JSON.',
    ]);
    assert.equal(events.at(-1)?.accepted, true);
  });

  it('says what each broken rule got, including nothing', async () => {
    const model = scripted([
      calls({ refundAmount: 4999, currency: 'USD' }),
      calls({ amount: 4999, currency: 'USD' }, 'c2'),
    ]);
    const events = await run(model.complete, false);
    assert.deepEqual(events[0].problems, [
      'refund.amount must be a safe integer and be a positive number and be at most 5000, but got nothing',
    ]);
    assert.equal(events.at(-1)?.accepted, true);
  });

  it('names the values in the tool schema without the rules', async () => {
    const model = scripted([calls({ amount: 1, currency: 'EUR' })]);
    let tools: object[] = [];
    await run((messages: object[], given?: object[]) => {
      tools = given ?? [];
      return model.complete(messages);
    }, false);
    assert.deepEqual(
      JSON.parse(
        JSON.stringify(
          (tools[0] as { function: { parameters: object } }).function.parameters
        )
      ),
      {
        type: 'object',
        properties: { amount: {}, currency: {} },
      }
    );
  });

  it('keeps names from the table out of shared prototypes', () => {
    const schema = argumentSchema([
      { path: '__proto__.x' },
      { path: 'constructor' },
    ]) as { properties: Record<string, { properties?: object }> };
    assert.equal(Object.hasOwn(Object.prototype, 'properties'), false);
    assert.equal(Object.hasOwn(Object.prototype, 'type'), false);
    assert.deepEqual(Object.keys(schema.properties), [
      '__proto__',
      'constructor',
    ]);
    assert.deepEqual(
      JSON.parse(JSON.stringify(schema)),
      JSON.parse(
        '{"type":"object","properties":{"__proto__":{"type":"object","properties":{"x":{}}},"constructor":{}}}'
      )
    );
  });

  it('only puts the rules in the instructions when asked', () => {
    const rules = fromTable('refund', TABLE).describe();
    assert.ok(instructions('refund', rules, true).includes(rules[0]));
    assert.ok(!instructions('refund', rules, false).includes(rules[0]));
  });
});
