/**
 * @file The Vercel function behind "Run the agent" in the post on contracts.
 * @author The OpenINF Authors & Friends
 * @license MIT OR Apache-2.0 OR BlueOak-1.0.0
 * @module {type ES6Module} services/contract-agent/api/run
 *
 * Takes a rules table and a task from the post, runs the agent loop in
 * ../lib/agent.mjs against a model through Vercel's AI Gateway, and streams
 * each attempt back as one line of JSON. It answers only the portal's own
 * pages, takes small inputs only, and limits how often one visitor can run
 * it, because every run spends model credit.
 */

import { runAgent } from '../lib/agent.mjs';

/**
 * Loads the contract code. On Vercel the build copies the portal's browser
 * bundle into this folder, because a function only ships files under its own
 * root; in a checkout it is read from where the portal keeps it.
 * @returns {Promise<{ fromTable: Function }>} The contract module.
 */
async function loadContracts() {
  try {
    return await import('../vendor/openinf-contract.min.js');
  } catch {
    return await import('../../../_assets/js/vendor/openinf-contract.min.js');
  }
}

const GATEWAY = 'https://ai-gateway.vercel.sh/v1/chat/completions';
// cspell:ignore deepseek nemotron
// Tried in order until one answers. The gateway's free tier covers only some
// models and the list changes, so a model it turns away (403) moves the run
// on to the next. `AGENT_MODELS` replaces the list, comma-separated.
const MODELS = (
  process.env.AGENT_MODELS ??
  'mistral/mistral-5-flash,deepseek/deepseek-v4.1-flash-1017,openai/gpt-5-mini,nvidia/nemotron-3.5-lightning-free,anthropic/claude-haiku-5.5'
)
  .split(',')
  .map((model) => model.trim())
  .filter(Boolean);

/**
 * The first model that answered, so later runs on this instance start there.
 * @type {{ model: string | undefined }}
 */
const pinned = { model: undefined };
const ALLOWED_ORIGINS = new Set(
  (process.env.ALLOWED_ORIGINS ?? 'https://open.inf.is')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean)
);

const MAX_TABLE = 2000;
const MAX_TASK = 300;
// Room for one tool call and the model's reasoning before it. Reasoning
// models spend part of this before they write anything, and a call cut off
// at the limit arrives as arguments that are not JSON.
const MAX_TOKENS = 2000;

// Runs per visitor in a window. Kept in memory, so each running instance of
// the function counts on its own: a speed bump, not a wall. The wall is the
// gateway's monthly credit.
const RUNS_PER_WINDOW = 5;
const WINDOW_MS = 10 * 60 * 1000;
/** @type {Map<string, number[]>} */
const recentRuns = new Map();
/** When idle visitors were last dropped, in milliseconds. */
const swept = { at: 0 };

// The whole run must end, with its last event sent, before Vercel stops the
// function (maxDuration in vercel.json is 60 seconds).
const RUN_BUDGET_MS = 50_000;
const REQUEST_TIMEOUT_MS = 20_000;

/**
 * Records a run for a visitor, unless they are over the limit.
 * @param {string} visitor Who is asking (their address).
 * @param {number} now The time, in milliseconds.
 * @returns {boolean} Whether the run may go ahead.
 */
export function allowRun(visitor, now) {
  // Drop visitors with no run in the window, so the map holds only recent
  // ones. Once a window is often enough.
  if (now - swept.at >= WINDOW_MS) {
    for (const [who, times] of recentRuns) {
      if (times.every((at) => now - at >= WINDOW_MS)) recentRuns.delete(who);
    }
    swept.at = now;
  }
  const kept = (recentRuns.get(visitor) ?? []).filter(
    (at) => now - at < WINDOW_MS
  );
  if (kept.length >= RUNS_PER_WINDOW) {
    recentRuns.set(visitor, kept);
    return false;
  }
  kept.push(now);
  recentRuns.set(visitor, kept);
  return true;
}

/**
 * The headers that let the portal's pages read a response.
 * @param {string} origin The page's origin, already allowed.
 * @returns {Record<string, string>} The headers.
 */
function corsHeaders(origin) {
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '600',
    vary: 'Origin',
  };
}

/**
 * A plain JSON answer.
 * @param {number} status The HTTP status.
 * @param {object} body What to send.
 * @param {Record<string, string>} headers Headers to add.
 * @returns {Response} The response.
 */
function answer(status, body, headers = {}) {
  return Response.json(body, { status, headers });
}

/**
 * The credential for the gateway: the deployment's own OIDC token, which
 * Vercel hands every request, or a key set by hand.
 * @param {Request} request The incoming request.
 * @returns {string | undefined} The bearer token.
 */
function gatewayToken(request) {
  return (
    process.env.AI_GATEWAY_API_KEY ??
    request.headers.get('x-vercel-oidc-token') ??
    process.env.VERCEL_OIDC_TOKEN
  );
}

/**
 * Lets a page from an allowed origin ask before it posts.
 * @param {Request} request The preflight request.
 * @returns {Response} The answer.
 */
export function OPTIONS(request) {
  const origin = request.headers.get('origin') ?? '';
  if (!ALLOWED_ORIGINS.has(origin)) return new Response(null, { status: 403 });
  return new Response(null, { status: 204, headers: corsHeaders(origin) });
}

/**
 * Compiles the visitor's table into a contract.
 * @param {Function} fromTable The contract module's table reader.
 * @param {string} table The Markdown table.
 * @returns {{ ok: true, contract: any } | { ok: false, reason: string }}
 *   The contract, or why the table does not compile.
 */
function compile(fromTable, table) {
  try {
    return { ok: true, contract: fromTable('refund', table) };
  } catch (error) {
    return {
      ok: false,
      reason: error instanceof Error ? error.message : String(error),
    };
  }
}

/**
 * Runs the agent and streams what happens.
 * @param {Request} request A POST with `{ table, task, tellRules }`.
 * @returns {Promise<Response>} One JSON object per line.
 */
export async function POST(request) {
  const origin = request.headers.get('origin') ?? '';
  if (!ALLOWED_ORIGINS.has(origin)) {
    return answer(403, { error: 'This endpoint only serves open.inf.is.' });
  }
  const headers = corsHeaders(origin);

  /** @type {{ table?: unknown, task?: unknown, tellRules?: unknown } | undefined} */
  const input = await request.json().catch(() => undefined);
  if (input === undefined) {
    return answer(400, { error: 'Send JSON.' }, headers);
  }
  const { table, task, tellRules } = input ?? {};
  if (typeof table !== 'string' || table.length > MAX_TABLE) {
    return answer(
      400,
      { error: `The table must be text of at most ${MAX_TABLE} characters.` },
      headers
    );
  }
  if (
    typeof task !== 'string' ||
    task.trim() === '' ||
    task.length > MAX_TASK
  ) {
    return answer(
      400,
      { error: `The task must be text of 1 to ${MAX_TASK} characters.` },
      headers
    );
  }

  const contracts = await loadContracts().catch((error) => {
    console.error(error); // skipcq: JS-0002 -- Vercel keeps this in the function's log
    return undefined;
  });
  if (contracts === undefined) {
    return answer(503, { error: 'The contract code is missing.' }, headers);
  }

  const compiled = compile(contracts.fromTable, table);
  if (!compiled.ok) {
    return answer(
      400,
      { error: `The table does not compile: ${compiled.reason}` },
      headers
    );
  }
  const { contract } = compiled;

  const visitor =
    request.headers.get('x-real-ip') ??
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    'unknown';
  if (!allowRun(visitor, Date.now())) {
    return answer(
      429,
      { error: 'That is a lot of runs. Try again in a few minutes.' },
      headers
    );
  }

  const token = gatewayToken(request);
  if (token === undefined) {
    return answer(503, { error: 'The model is not set up yet.' }, headers);
  }

  const deadline = Date.now() + RUN_BUDGET_MS;

  /**
   * Asks one model for its next message, within what is left of the run's
   * time.
   * @param {string} id The gateway's model id.
   * @param {object[]} messages The conversation so far.
   * @param {object[]} tools The tools it may call.
   * @returns {Promise<Response>} The gateway's response.
   */
  async function ask(id, messages, tools) {
    // A reader who has gone stops the run, so nothing more is spent on it.
    request.signal.throwIfAborted();
    const left = Math.min(REQUEST_TIMEOUT_MS, deadline - Date.now());
    if (left <= 0) throw new Error('The model took too long; the run stopped.');
    try {
      return await send(id, messages, tools, left);
    } catch (error) {
      if (error instanceof Error && error.name === 'TimeoutError') {
        throw new Error('The model took too long; the run stopped.');
      }
      throw error;
    }
  }

  /**
   * Sends one request to the gateway.
   * @param {string} id The gateway's model id.
   * @param {object[]} messages The conversation so far.
   * @param {object[]} tools The tools it may call.
   * @param {number} timeout How long to wait, in milliseconds.
   * @returns {Promise<Response>} The gateway's response.
   */
  function send(id, messages, tools, timeout) {
    return fetch(GATEWAY, {
      method: 'POST',
      headers: {
        authorization: `Bearer ${token}`,
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        model: id,
        messages,
        tools,
        // biome-ignore lint/style/useNamingConvention: the chat-completions API's name
        max_tokens: MAX_TOKENS,
        // Little thinking is needed to fill in a form, and what is spent
        // here comes out of MAX_TOKENS. Only OpenAI's models take this.
        ...(id.startsWith('openai/') && {
          // biome-ignore lint/style/useNamingConvention: the chat-completions API's name
          reasoning_effort: 'minimal',
        }),
      }),
      signal: AbortSignal.any([request.signal, AbortSignal.timeout(timeout)]),
    });
  }

  /** The model this run settled on, once one has answered. */
  let model = pinned.model;
  /**
   * Tells the page which model answered.
   * @param {string} id The model's id.
   */
  let onModel = (id) => id;

  /**
   * Asks the model for its next message. The model that answered last goes
   * first; each model the gateway turns away with a 403 gives way to the
   * next in the list, and the first to answer is kept for later turns.
   * @param {object[]} messages The conversation so far.
   * @param {object[]} tools The tools it may call.
   * @returns {Promise<import('../lib/agent.mjs').AssistantMessage>} Its reply.
   */
  async function complete(messages, tools) {
    const candidates =
      model === undefined
        ? MODELS
        : [model, ...MODELS.filter((other) => other !== model)];
    let response = await ask(candidates[0], messages, tools);
    for (const [index, candidate] of candidates.entries()) {
      if (index > 0) response = await ask(candidate, messages, tools);
      if (response.ok) {
        if (candidate !== model) {
          model = candidate;
          pinned.model = candidate;
          onModel(candidate);
        }
        break;
      }
      if (response.status !== 403 || candidate === candidates.at(-1)) break;
      await response.body?.cancel();
    }
    if (!response.ok) {
      // The gateway says why in its error body (for example
      // `customer_verification_required`, or a model the free tier does not
      // cover); pass its type and message on, cut short.
      const body = await response.json().catch(() => ({}));
      const reason = [body?.error?.type, body?.error?.message]
        .filter((part) => typeof part === 'string' && part !== '')
        .join(': ')
        .slice(0, 200);
      throw new Error(
        `The model answered ${response.status}${reason ? ` (${reason})` : ''}.`
      );
    }
    const body = await response.json();
    const [choice] = body.choices;
    if (choice.finish_reason === 'length') {
      throw new Error(
        `The model ran out of room (${MAX_TOKENS} tokens) before it finished.`
      );
    }
    return choice.message;
  }

  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      /**
       * Sends one event as a line of JSON.
       * @param {object} event What happened.
       */
      const emit = (event) => {
        if (request.signal.aborted) return;
        controller.enqueue(encoder.encode(`${JSON.stringify(event)}\n`));
      };
      try {
        onModel = (id) => emit({ type: 'model', model: id });
        if (model !== undefined) emit({ type: 'model', model });
        for await (const event of runAgent({
          contract,
          name: 'refund',
          task,
          tellRules: tellRules === true,
          complete,
        })) {
          emit(event);
        }
      } catch (error) {
        console.error(error); // skipcq: JS-0002 -- Vercel keeps this in the function's log
        emit({
          type: 'error',
          message:
            error instanceof Error && error.message.startsWith('The model')
              ? error.message
              : 'The run stopped unexpectedly.',
        });
      } finally {
        try {
          controller.close();
        } catch {
          // The reader cancelled the stream, which closed it already.
        }
      }
    },
  });

  return new Response(stream, {
    headers: {
      ...headers,
      'Content-Type': 'application/x-ndjson; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}
