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
  issues.textContent = JSON.stringify(standard.issues ?? [], null, 2);
}

for (const button of document.querySelectorAll('[data-answer]')) {
  button.addEventListener('click', () => {
    const answer = ANSWERS.get(button.dataset.answer);
    if (answer === undefined) return;
    answerBox.value = JSON.stringify(answer, null, 2);
    update();
  });
}

document
  .getElementById('contract-check-reset')
  .addEventListener('click', () => {
    rulesBox.value = RULES;
    update();
  });

rulesBox.addEventListener('input', update);
answerBox.addEventListener('input', update);

rulesBox.value = RULES;
answerBox.value = JSON.stringify(ANSWERS.get('first'), null, 2);
update();
