/**
 * @file The agent loop behind "Run the agent" in the post on contracts.
 * @author The OpenINF Authors & Friends
 * @license MIT OR Apache-2.0 OR BlueOak-1.0.0
 * @module {type ES6Module} services/contract-agent/lib/agent
 *
 * A model is given a task and one tool. Every call it makes to the tool is
 * checked against a contract before anything would run; a call that breaks a
 * rule comes back to the model as the contract's own sentences, and the model
 * gets another turn. Nothing here reaches the network: the caller hands in
 * `complete`, so the loop can be tested with a stand-in model.
 */

/** The model turns one run may take, counting the first. */
export const MAX_TURNS = 4;

/**
 * @typedef {object} ToolCall
 * @property {string} id The id the model gave the call.
 * @property {string} name The tool it called.
 * @property {string} arguments The arguments, as the JSON text the model wrote.
 */

/**
 * @typedef {object} AssistantMessage
 * @property {'assistant'} role Always `assistant`.
 * @property {string | null} [content] Any text the model wrote.
 * @property {{ id: string, type: 'function', function: { name: string, arguments: string } }[]} [tool_calls]
 *   The tools it called, in the shape chat-completion APIs use.
 */

/**
 * @typedef {object} RunEvent
 * @property {'attempt' | 'done'} type What happened.
 * @property {number} [turn] Which model turn the attempt came from (1-based).
 * @property {unknown} [sent] What the model sent the tool, parsed.
 * @property {string[]} [problems] Each broken rule, as a sentence; empty when
 *   the call went through.
 * @property {boolean} [accepted] On `done`: whether a call went through.
 * @property {string} [reply] On `done`: the model's last words, if it stopped
 *   calling the tool without getting a call through.
 */

/**
 * Builds the instructions the model starts from.
 * @param {string} name The tool's name.
 * @param {string[]} rules The contract's rules as sentences.
 * @param {boolean} tellRules Whether the model sees the rules up front.
 * @returns {string} The system prompt.
 */
export function instructions(name, rules, tellRules) {
  const lines = [
    `Carry out the user's request by calling the \`${name}\` tool.`,
    'If the tool says the call broke a rule, correct the call and try again.',
    'Do not ask the user questions; make reasonable choices yourself.',
  ];
  if (tellRules) {
    lines.push('', 'The tool only accepts calls where:');
    for (const rule of rules) lines.push(`- ${rule}`);
  }
  return lines.join('\n');
}

/**
 * Describes what a call sent for a value the way a person would, short.
 * @param {unknown} value What was sent.
 * @returns {string} `nothing` for a missing value, the kind of an object
 *   or array, or a short form of anything else, the way the SDK's proxy
 *   shows it.
 */
export function shown(value) {
  if (value === undefined) return 'nothing';
  if (value === null) return 'null';
  if (Array.isArray(value)) return 'an array';
  if (typeof value === 'object') return 'an object';
  const text =
    typeof value === 'string' ? JSON.stringify(value) : String(value);
  return text.length > 60 ? `${text.slice(0, 60)}…` : text;
}

/**
 * Builds the tool's argument schema from the contract's value names, so the
 * model knows what to send and where, even when it is not told the rules.
 * It names the values and their nesting only; the rules stay in the
 * contract, which checks every call.
 * @param {readonly { path: string }[]} rules The contract's rules.
 * @returns {object} A JSON Schema for the arguments.
 */
export function argumentSchema(rules) {
  // The paths come from the visitor's table, so a name such as `__proto__`
  // must stay an ordinary key: every dictionary here has no prototype.
  const root = { type: 'object', properties: Object.create(null) };
  for (const { path } of rules) {
    let node = root;
    for (const segment of path.split('.')) {
      node.type = 'object';
      node.properties ??= Object.create(null);
      if (!Object.hasOwn(node.properties, segment)) {
        node.properties[segment] = Object.create(null);
      }
      node = node.properties[segment];
    }
  }
  return root;
}

/**
 * Reads the arguments the model wrote, which are meant to be JSON.
 * @param {string} text The arguments.
 * @returns {{ ok: true, value: unknown } | { ok: false, problem: string }}
 */
function parseArguments(text) {
  try {
    return { ok: true, value: JSON.parse(text) };
  } catch {
    return { ok: false, problem: 'The arguments were not valid JSON.' };
  }
}

/**
 * Checks one tool call: its name, its arguments' JSON, then the contract.
 * @param {{ check(value: unknown): { ok: boolean, violations?: { message: string, received: unknown }[] } }} contract
 *   The contract the arguments must keep.
 * @param {string} name The one tool there is.
 * @param {{ function: { name: string, arguments: string } }} call The call.
 * @returns {{ sent?: unknown, problems: string[] }} What was sent, if it
 *   parsed, and each broken rule; none means the call is accepted.
 */
function judge(contract, name, call) {
  if (call.function.name !== name) {
    return { problems: [`There is no tool named '${call.function.name}'.`] };
  }
  const parsed = parseArguments(call.function.arguments);
  if (!parsed.ok) return { problems: [parsed.problem] };
  const result = contract.check(parsed.value);
  return {
    sent: parsed.value,
    problems: result.ok
      ? []
      : (result.violations ?? []).map(
          (broken) => `${broken.message}, but got ${shown(broken.received)}`
        ),
  };
}

/**
 * Runs the loop and reports each attempt as it happens.
 * @param {object} options How to run.
 * @param {{ rules: readonly { path: string }[], check(value: unknown): { ok: boolean, violations?: { message: string, received: unknown }[] }, describe(): string[] }} options.contract
 *   The contract every call is checked against.
 * @param {string} options.name The tool's name.
 * @param {string} options.task What the user asks for.
 * @param {boolean} options.tellRules Whether the rules go in the instructions.
 * @param {(messages: object[], tools: object[]) => Promise<AssistantMessage>} options.complete
 *   Asks the model for its next message.
 * @returns {AsyncGenerator<RunEvent>} One event per tool call, then `done`.
 */
export async function* runAgent({ contract, name, task, tellRules, complete }) {
  const tools = [
    {
      type: 'function',
      function: {
        name,
        description: `Submits the ${name}. The value is checked before anything runs.`,
        parameters: argumentSchema(contract.rules),
      },
    },
  ];
  const messages = [
    {
      role: 'system',
      content: instructions(name, contract.describe(), tellRules),
    },
    { role: 'user', content: task },
  ];

  for (let turn = 1; turn <= MAX_TURNS; turn++) {
    const message = await complete(messages, tools);
    const calls = message.tool_calls ?? [];
    if (calls.length === 0) {
      yield { type: 'done', accepted: false, reply: message.content ?? '' };
      return;
    }

    messages.push({
      role: 'assistant',
      content: message.content ?? null,
      // biome-ignore lint/style/useNamingConvention: the chat-completions API's name
      tool_calls: calls,
    });

    let accepted = false;
    for (const call of calls) {
      const { sent, problems } = judge(contract, name, call);

      if (problems.length === 0) accepted = true;
      yield { type: 'attempt', turn, sent, problems };
      messages.push({
        role: 'tool',
        // biome-ignore lint/style/useNamingConvention: the chat-completions API's name
        tool_call_id: call.id,
        content:
          problems.length === 0
            ? 'Accepted.'
            : `Rejected. Nothing ran. Fix these and call again:\n${problems
                .map((problem) => `- ${problem}`)
                .join('\n')}`,
      });
    }

    if (accepted) {
      yield { type: 'done', accepted: true };
      return;
    }
  }

  yield { type: 'done', accepted: false };
}
