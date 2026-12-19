// The live contract example in the post on contracts (see
// _includes/contract-check.liquid). A rules table is compiled into a
// contract as the reader types, and the agent's answer below it is checked
// against that contract. Everything the page shows is written with
// `textContent`, so nothing typed into either box is ever read as markup.

import { fromTable } from './vendor/openinf-contract.min.js';

const RULES = `| Value | Rule |
| --- | --- |
| \`refund.orderId\` | non-empty string |
| \`refund.amount\` | safe integer, positive, at most 5000 |
| \`refund.currency\` | one of: USD, EUR, GBP |
| \`refund.reason\` | one of: duplicate, fraud, requested |
| \`refund.note\` | optional, non-empty string |`;

/** Answers an agent might send, from a first guess to a fixed one. */
const ANSWERS = new Map([
  [
    'first',
    {
      orderId: 'A-1042',
      amount: 49.99,
      currency: 'usd',
      reason: 'customer was unhappy',
    },
  ],
  [
    'fixed',
    {
      orderId: 'A-1042',
      amount: 4999,
      currency: 'USD',
      reason: 'requested',
      note: 'Customer asked by email.',
    },
  ],
  [
    'hostile',
    {
      orderId: '',
      amount: '5000',
      currency: 'USD',
      reason: 'requested',
      note: '',
    },
  ],
]);

const rulesBox = document.getElementById('contract-check-rules');
const answerBox = document.getElementById('contract-check-answer');
const toldList = document.getElementById('contract-check-told');
const rulesError = document.getElementById('contract-check-rules-error');
const verdict = document.getElementById('contract-check-verdict');
const breaks = document.getElementById('contract-check-breaks');
const thrown = document.getElementById('contract-check-thrown');
const issues = document.getElementById('contract-check-issues');

/**
 * Empties an element and fills it with one list item per line.
 * @param {HTMLElement} list The list.
 * @param {string[]} lines The text of each item.
 */
function fillList(list, lines) {
  list.replaceChildren(
    ...lines.map((line) => {
      const item = document.createElement('li');
      item.textContent = line;
      return item;
    })
  );
}

/**
 * Renders what was received the way a person would write it.
 * @param {unknown} value What the agent sent.
 * @returns {string} The value, or a word saying it was missing.
 */
function shown(value) {
  return value === undefined ? 'nothing' : JSON.stringify(value);
}

/**
 * Appends one piece of JSON, colored by what it is.
 * @param {Node} parent Where it goes.
 * @param {string} kind The token class, such as `string` or `punctuation`.
 * @param {string} text The text.
 */
function token(parent, kind, text) {
  const span = document.createElement('span');
  span.className = `token ${kind}`;
  span.textContent = text;
  parent.append(span);
}

/**
 * Writes a value as indented, colored JSON. Values at the given paths are
 * marked, so a reader sees at once which ones broke a rule or were fixed.
 * @param {HTMLElement} code Where it goes; its old content is replaced.
 * @param {unknown} value What the agent sent.
 * @param {Map<string, 'bad' | 'fixed'>} [marks] Paths to mark, written as the
 *   contract writes them, such as `amount`.
 */
function showJson(code, value, marks = new Map()) {
  code.replaceChildren();
  if (value === undefined) {
    code.textContent = 'nothing';
    return;
  }
  /**
   * Writes one value and everything inside it.
   * @param {Node} parent Where it goes.
   * @param {unknown} item The value.
   * @param {number} depth How deeply it is nested, for the indent.
   * @param {string} path Its path from the top, or '' for the top.
   * @param {boolean} [marked] Whether its mark is already written.
   */
  const write = (parent, item, depth, path, marked = false) => {
    const mark = marked ? undefined : marks.get(path);
    if (mark !== undefined) {
      const span = document.createElement('mark');
      span.className = `cc-mark-${mark}`;
      parent.append(span);
      write(span, item, depth, path, true);
      return;
    }
    if (item === null || typeof item !== 'object') {
      const kinds = { string: 'string', number: 'number' };
      token(parent, kinds[typeof item] ?? 'boolean', JSON.stringify(item));
      return;
    }
    const entries = Array.isArray(item)
      ? item.map((child, index) => [String(index), child, false])
      : Object.entries(item).map(([key, child]) => [key, child, true]);
    const [open, close] = Array.isArray(item) ? ['[', ']'] : ['{', '}'];
    token(parent, 'punctuation', open);
    if (entries.length === 0) {
      token(parent, 'punctuation', close);
      return;
    }
    const inner = '  '.repeat(depth + 1);
    entries.forEach(([key, child, named], index) => {
      parent.append(`\n${inner}`);
      if (named) {
        token(parent, 'property', JSON.stringify(key));
        token(parent, 'punctuation', ':');
        parent.append(' ');
      }
      write(parent, child, depth + 1, path === '' ? key : `${path}.${key}`);
      if (index < entries.length - 1) token(parent, 'punctuation', ',');
    });
    parent.append(`\n${'  '.repeat(depth)}`);
    token(parent, 'punctuation', close);
  };
  write(code, value, 0, '');
}

/**
 * Finds the paths a value breaks under the rules in the box.
 * @param {unknown} value What the agent sent.
 * @returns {string[]} The broken paths; none if the rules do not compile.
 */
function brokenPaths(value) {
  try {
    const result = fromTable('refund', rulesBox.value).check(value);
    return result.ok ? [] : result.violations.map((broken) => broken.path);
  } catch {
    return [];
  }
}

/**
 * Compiles the rules, or says why they do not compile.
 * @returns {object | undefined} The contract, if the table is sound.
 */
function compileRules() {
  try {
    const contract = fromTable('refund', rulesBox.value);
    rulesError.hidden = true;
    fillList(toldList, contract.describe());
    return contract;
  } catch (error) {
    rulesError.hidden = false;
    rulesError.textContent = `The table does not compile: ${error.message}`;
    toldList.replaceChildren();
    return undefined;
  }
}

/**
 * Parses the answer box, or says why it is not JSON.
 * @returns {{ ok: true, value: unknown } | { ok: false, message: string }}
 */
function readAnswer() {
  try {
    return { ok: true, value: JSON.parse(answerBox.value) };
  } catch (error) {
    return { ok: false, message: error.message };
  }
}

/**
 * Shows the verdict in one line and colors it.
 * @param {'pass' | 'fail' | 'idle'} state How the check went.
 * @param {string} text What to say.
 */
function say(state, text) {
  verdict.dataset.state = state;
  verdict.textContent = text;
}

/**
 * Compiles the rules, checks the answer against them, and shows the result.
 * Runs on every edit to either box.
 */
function update() {
  const contract = compileRules();
  breaks.replaceChildren();
  thrown.textContent = '';
  issues.textContent = '';

  if (contract === undefined) {
    say('idle', 'Fix the table to check an answer.');
    return;
  }

  const answer = readAnswer();
  if (!answer.ok) {
    say('fail', `The answer is not JSON: ${answer.message}`);
    return;
  }

  const result = contract.check(answer.value);
  if (result.ok) {
    say('pass', 'Every rule holds. This answer would go through.');
    thrown.textContent = 'Nothing. The tool runs.';
  } else {
    const count = result.violations.length;
    say(
      'fail',
      `${count} rule${count === 1 ? '' : 's'} broken. The tool does not run.`
    );
    fillList(
      breaks,
      result.violations.map(
        (broken) => `${broken.message}, but got ${shown(broken.received)}.`
      )
    );
    try {
      contract.assert(answer.value);
    } catch (error) {
      thrown.textContent = `${error.code ?? error.name}: ${error.message}`;
    }
  }

  const standard = contract['~standard'].validate(answer.value);
  showJson(issues, standard.issues ?? []);
}

/**
 * Marks one example answer as the one shown, and the others as not.
 * @param {Element | null} chosen The button for the answer in the box, or
 *   null when the reader has typed their own.
 */
function pressOnly(chosen) {
  for (const button of document.querySelectorAll('[data-answer]'))
    button.setAttribute('aria-pressed', String(button === chosen));
}

for (const button of document.querySelectorAll('[data-answer]')) {
  button.addEventListener('click', () => {
    const answer = ANSWERS.get(button.dataset.answer);
    if (answer === undefined) return;
    answerBox.value = JSON.stringify(answer, null, 2);
    update();
    pressOnly(button);
  });
}

const resetButton = document.getElementById('contract-check-reset');
resetButton.addEventListener('click', () => {
  rulesBox.value = RULES;
  update();
});

rulesBox.addEventListener('input', update);
answerBox.addEventListener('input', () => {
  update();
  pressOnly(null);
});

rulesBox.value = RULES;
answerBox.value = JSON.stringify(ANSWERS.get('first'), null, 2);
update();
pressOnly(document.querySelector('[data-answer="first"]'));

// "Run a real agent": posts the rules and a task to the agent function, and
// writes each step of the run as the function streams it back, one JSON
// object per line.

const runSection = document.getElementById('contract-check-run');
const taskBox = document.getElementById('contract-check-task');
const tellBox = document.getElementById('contract-check-tell');
const goButton = document.getElementById('contract-check-go');
const runStatus = document.getElementById('contract-check-run-status');
const steps = document.getElementById('contract-check-attempts');

/**
 * The model that answered this run, as the gateway names it, the calls it
 * made, whether the stream said how the run ended, and the first step's
 * title, which names the model once it is known.
 * @type {{
 *   model: string,
 *   calls: { sent?: unknown, problems: string[] }[],
 *   ended: boolean,
 *   firstTitle: HTMLElement | null,
 * }}
 */
const run = { model: '', calls: [], ended: false, firstTitle: null };

/**
 * The model's short name, without the provider in front.
 * @returns {string} The name, or "The model" before the model is known.
 */
function modelName() {
  return run.model === '' ? 'The model' : run.model.split('/').at(-1);
}

/**
 * Adds one numbered step to the run.
 * @param {string} title What happened, in a few words.
 * @param {'pass' | 'fail' | 'idle'} state How the step went.
 * @param {...Node} body What the step shows.
 * @returns {HTMLElement} The step's title, so it can be changed later.
 */
function addStep(title, state, ...body) {
  const item = document.createElement('li');
  item.dataset.state = state;
  const heading = document.createElement('p');
  heading.className = 'cc-step-title';
  heading.textContent = title;
  item.append(heading, ...body);
  steps.append(item);
  return heading;
}

/**
 * Makes a paragraph.
 * @param {string} text Its text.
 * @returns {HTMLParagraphElement} The paragraph.
 */
function paragraph(text) {
  const element = document.createElement('p');
  element.textContent = text;
  return element;
}

/**
 * Makes a block of code under a title bar, as the example above has.
 * @param {string} title What the code is.
 * @param {unknown} value The value, shown as JSON.
 * @param {Map<string, 'bad' | 'fixed'>} marks Paths to mark.
 * @returns {HTMLDivElement} The block.
 */
function codeBlock(title, value, marks) {
  const file = document.createElement('div');
  file.className = 'cc-file';
  const bar = document.createElement('div');
  bar.className = 'cc-file-bar';
  bar.append(paragraph(title));
  const pre = document.createElement('pre');
  pre.className = 'cc-code';
  const code = document.createElement('code');
  showJson(code, value, marks);
  pre.append(code);
  file.append(bar, pre);
  return file;
}

/**
 * Shows the run's state in one line.
 * @param {'pass' | 'fail' | 'idle'} state How it is going.
 * @param {string} text What to say.
 */
function sayRun(state, text) {
  runStatus.dataset.state = state;
  runStatus.textContent = text;
}

/**
 * Adds one of the model's calls to the run, and what the contract did with it.
 * @param {{ turn: number, sent?: unknown, problems: string[] }} event The
 *   attempt.
 */
function showAttempt(event) {
  run.calls.push({
    sent: event.sent,
    problems: Array.isArray(event.problems) ? event.problems.map(String) : [],
  });
  const { problems } = run.calls.at(-1);
  const tries = run.calls.length;
  const bad = brokenPaths(event.sent);
  const fixed = tries === 1 ? [] : brokenPaths(run.calls[0].sent);
  const marks = new Map([
    ...fixed
      .filter((path) => !bad.includes(path))
      .map((path) => [path, 'fixed']),
    ...bad.map((path) => [path, 'bad']),
  ]);
  addStep(
    tries === 1
      ? `${modelName()} writes a tool call`
      : `${modelName()} writes a new call`,
    'idle',
    codeBlock(`Call ${tries}`, event.sent, marks)
  );

  if (problems.length === 0) {
    addStep(
      'The contract lets it through',
      'pass',
      paragraph(
        'Every rule holds, so the refund tool runs. It is pretend, so nothing is refunded.'
      )
    );
  } else {
    const list = document.createElement('ul');
    list.className = 'cc-told cc-bad';
    fillList(list, problems);
    const body = [
      paragraph(
        'The refund tool does not run. These sentences go back to the model instead:'
      ),
      list,
    ];
    if (tries === 1 && event.sent !== undefined)
      body.push(
        paragraph(
          'Without a contract, this call would have gone straight to the refund tool, wrong values and all.'
        )
      );
    addStep('The contract stops it', 'fail', ...body);
  }
}

/**
 * Handles one line of the stream.
 * @param {{ type: string } & Record<string, unknown>} event What happened.
 */
function onEvent(event) {
  if (run.ended) return;
  if (event.type === 'model') {
    run.model = String(event.model);
    if (run.firstTitle !== null)
      run.firstTitle.textContent = `The task goes to ${modelName()}`;
  } else if (event.type === 'attempt') {
    showAttempt(event);
  } else if (event.type === 'done') {
    run.ended = true;
    const tries = run.calls.length;
    const ran = run.calls.filter((call) => call.problems.length === 0).length;
    if (event.accepted) {
      sayRun(
        'pass',
        `Done in ${tries} tr${tries === 1 ? 'y' : 'ies'}. ${ran === 1 ? 'The refund tool ran once, with a call that kept every rule.' : `The refund tool ran ${ran} times, each with a call that kept every rule.`}`
      );
    } else if (typeof event.reply !== 'string') {
      sayRun('fail', 'The agent ran out of tries. The refund tool never ran.');
    } else if (event.reply === '') {
      sayRun('fail', 'The model stopped without calling the refund tool.');
    } else {
      sayRun('fail', `The agent gave up: ${event.reply}`);
    }
  } else if (event.type === 'error') {
    run.ended = true;
    sayRun('fail', String(event.message));
  }
}

/**
 * Locks the inputs while a run is going, since the server checks every call
 * against the rules it was sent and the page checks against the box, and the
 * steps refer to the task and the choice above them.
 * @param {boolean} locked Whether a run is going.
 */
function lockRules(locked) {
  goButton.disabled = locked;
  resetButton.disabled = locked;
  rulesBox.readOnly = locked;
  taskBox.readOnly = locked;
  tellBox.disabled = locked;
}

/**
 * Starts the run's list with what the model is given.
 */
function showTask() {
  const given = document.createElement('p');
  const tool = document.createElement('code');
  tool.textContent = 'refund';
  given.append(
    'With the task above, the model gets one tool, ',
    tool,
    tellBox.checked
      ? ', and the sentences the table reads back as. It has to write the call itself.'
      : ', and nothing about the rules. It has to write the call itself.'
  );
  run.firstTitle = addStep('The task goes to the model', 'idle', given);
}

/** Runs the agent once and streams the result into the page. */
async function runAgentOnce() {
  lockRules(true);
  steps.replaceChildren();
  run.model = '';
  run.calls = [];
  run.ended = false;
  showTask();
  sayRun('idle', 'Running…');
  let streaming = false;
  try {
    const response = await fetch(runSection.dataset.endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        table: rulesBox.value,
        task: taskBox.value,
        tellRules: tellBox.checked,
      }),
    });
    if (!response.ok || response.body === null) {
      const body = await response.json().catch(() => ({}));
      sayRun(
        'fail',
        typeof body.error === 'string'
          ? body.error
          : `The agent is unavailable (${response.status}).`
      );
      return;
    }

    const reader = response.body
      .pipeThrough(new TextDecoderStream())
      .getReader();
    streaming = true;
    let pending = '';
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      pending += value;
      const lines = pending.split('\n');
      pending = lines.pop() ?? '';
      for (const line of lines)
        if (line.trim() !== '') onEvent(JSON.parse(line));
    }
    if (pending.trim() !== '') onEvent(JSON.parse(pending));
    if (!run.ended)
      sayRun('fail', 'The run was cut off before it finished. Try again.');
  } catch {
    if (streaming)
      sayRun('fail', 'The run was cut off before it finished. Try again.');
    else
      sayRun(
        'fail',
        location.origin === 'https://open.inf.is'
          ? 'Could not reach the agent. Try again in a moment.'
          : 'The agent only answers pages on open.inf.is, so it cannot run here.'
      );
  } finally {
    lockRules(false);
  }
}

goButton.addEventListener('click', runAgentOnce);
