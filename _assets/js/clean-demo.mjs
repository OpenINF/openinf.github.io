/**
 * @file The panels of the 3.2 release post: data to clean, and a race.
 * @author The OpenINF Authors & Friends
 * @license MIT OR Apache-2.0 OR BlueOak-1.0.0
 *
 * The build runs `answer` for the values the page starts with, so the panel is
 * complete before this loads, and without it.
 */

import {
  clean,
  fromText,
  hasInterface,
  isBoolean,
  isIntegerInRange,
  isString,
  withDefault,
} from './vendor/openinf-sdk-clean.min.mjs';

/** What the panel's guard is made of, by field. Its code is in the panel. */
const fields = {
  host: withDefault(isString, 'localhost'),
  port: fromText(isIntegerInRange(1, 65_535)),
  verbose: withDefault(fromText(isBoolean), false),
};

const isServer = hasInterface('Server', fields);

/** What the page starts with. An empty text is a field that isn't sent. */
export const start = { host: '', port: '3000', verbose: '', isAdmin: 'true' };

/**
 * Writes a value the way it looks in code.
 * @param {string | number | boolean} value The value.
 * @returns {string} The value as code.
 */
const write = (value) =>
  typeof value === 'string'
    ? `'${value.replace(/['\\]/g, String.raw`\$&`)}'`
    : String(value);

/**
 * Says what became of a field that the guard names and accepts.
 * @param {string | undefined} was What was sent, if anything.
 * @param {string | number | boolean} now What `clean` gave back.
 * @returns {{ state: string, value: string, note: string }} What happened, the
 *   value that is left, and the words for it.
 */
function compare(was, now) {
  const value = write(now);

  if (was === undefined) return { state: 'filled', value, note: 'filled in' };
  if (now === was) return { state: 'kept', value, note: 'kept' };

  return { state: 'converted', value, note: `text to ${typeof now}` };
}

/**
 * Says what became of a field that the guard doesn't name.
 * @param {string | undefined} was What was sent, if anything.
 * @returns {{ state: string, value: string, note: string }} The same as
 *   `compare`.
 */
const drop = (was) =>
  was === undefined
    ? { state: 'absent', value: '', note: 'not sent' }
    : { state: 'left-out', value: write(was), note: 'left out' };

/**
 * Says what became of a field of data that was refused.
 * @param {string} name The field.
 * @param {{ message: string, path: string[] }[]} issues What is wrong.
 * @returns {{ state: string, value: string, note: string }} The same as
 *   `compare`.
 */
function refuse(name, issues) {
  const issue = issues.find(({ path }) => path[0] === name);

  return issue === undefined
    ? { state: 'held', value: '', note: 'nothing wrong here' }
    : { state: 'refused', value: '', note: issue.message };
}

/**
 * Says what became of one field.
 * @param {string} name The field.
 * @param {object} sent The fields that were sent.
 * @param {object} result What `clean` gave back.
 * @returns {{ state: string, value: string, note: string }} The same as
 *   `compare`.
 */
function follow(name, sent, { value, issues }) {
  if (!Object.hasOwn(fields, name)) return drop(sent[name]);
  if (issues !== undefined) return refuse(name, issues);

  return compare(sent[name], value[name]);
}

/**
 * Cleans what was typed, and says what became of each field.
 * @param {Record<string, string>} typed The text for each field.
 * @returns {{ rows: object[], value: string | null, issues: string | null }}
 *   Every field, the object that the program gets as code, and the issues
 *   reported when refused.
 */
export function answer(typed) {
  const sent = Object.fromEntries(
    Object.entries(typed).filter(([, text]) => text !== '')
  );
  const result = clean(isServer, sent);
  const value =
    result.issues === undefined
      ? `{ ${Object.entries(result.value)
          .map(([name, left]) => `${name}: ${write(left)}`)
          .join(', ')} }`
      : null;
  const issues =
    result.issues === undefined
      ? null
      : result.issues
          .map(({ path, message }) => `${path.join('.')}: ${message}`)
          .join('\n');

  return {
    rows: Object.keys(typed).map((name) => ({
      name,
      ...follow(name, sent, result),
    })),
    value,
    issues,
  };
}

/**
 * Changes an element's words only if they differ, so that a screen reader is
 * told about the field that changed and no other.
 * @param {Element} element The element.
 * @param {string} text Its words.
 */
const say = (element, text) => {
  if (element.textContent !== text) element.textContent = text;
};

/**
 * Lets a reader change what comes in.
 * @param {HTMLElement | null} panel The panel.
 */
function runClean(panel) {
  if (!panel) return;
  const inputs = [...panel.querySelectorAll('input')];
  const buttons = [...panel.querySelectorAll('[data-set]')];
  const verdict = panel.querySelector('[data-verdict]');
  const verdictLabel = panel.querySelector('[data-verdict-label]');

  /** Cleans what is in the fields now, and shows the answer. */
  const update = () => {
    const current = Object.fromEntries(
      inputs.map((input) => [input.name, input.value])
    );
    const { rows, value, issues } = answer(current);

    for (const { name, state, value: left, note } of rows) {
      const row = panel.querySelector(`[data-field='${name}']`);

      row.dataset.state = state;
      row
        .querySelector('input')
        .setAttribute('aria-invalid', String(state === 'refused'));
      say(row.querySelector('[data-value]'), left);
      say(row.querySelector('[data-note]'), note);
    }

    for (const button of buttons) {
      const preset = { ...start, ...JSON.parse(button.dataset.set) };
      const matches = inputs.every(
        (input) => current[input.name] === preset[input.name]
      );

      button.setAttribute('aria-pressed', String(matches));
    }

    verdict.dataset.verdict = value === null ? 'refused' : 'clean';
    if (verdictLabel) {
      say(
        verdictLabel,
        value === null ? 'issues returned (value is undefined)' : 'value is now'
      );
    }
    say(verdict, value ?? issues ?? 'undefined');
  };

  for (const input of inputs) {
    input.readOnly = false;
    input.addEventListener('input', update);
  }

  for (const button of buttons) {
    button.addEventListener('click', () => {
      const values = { ...start, ...JSON.parse(button.dataset.set) };

      for (const input of inputs) input.value = values[input.name];
      update();
    });
  }

  panel.querySelector('[data-tries]').hidden = false;
  // A browser can bring back what was typed before a reload.
  update();
}

/**
 * Runs the race when it comes into view, and lets the reader switch cases.
 * @param {HTMLElement | null} panel The panel.
 */
function runRace(panel) {
  if (!panel) return;
  const again = panel.querySelector('[data-again]');
  const modes = [...panel.querySelectorAll('[data-old]')];
  const oldBar = panel.querySelector("[data-lane='old']");
  const newBar = panel.querySelector("[data-lane='new']");
  const oldLabel = panel.querySelector("[data-label='old']");
  const newLabel = panel.querySelector("[data-label='new']");
  const gain = panel.querySelector('[data-gain]');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /** Starts both bars from zero at ten milliseconds per nanosecond. */
  const race = () => {
    if (reduced) return;
    for (const bar of [oldBar, newBar]) {
      for (const running of bar.getAnimations()) running.cancel();
      const time = Number(bar.dataset.nanoseconds);

      bar.animate([{ scale: '0 1' }, { scale: '1 1' }], {
        duration: time * 10,
        easing: 'linear',
      });
    }
  };

  for (const mode of modes) {
    mode.hidden = false;
    mode.addEventListener('click', () => {
      const oldNs = Number(mode.dataset.old);
      const newNs = Number(mode.dataset.new);

      for (const other of modes) {
        other.setAttribute('aria-pressed', String(other === mode));
      }
      oldBar.dataset.nanoseconds = String(oldNs);
      newBar.dataset.nanoseconds = String(newNs);
      newBar.style.width = `${((newNs / oldNs) * 100).toFixed(1)}%`;
      say(oldLabel, `${oldNs.toLocaleString('en-US')} nanoseconds`);
      say(newLabel, `${newNs.toLocaleString('en-US')} nanoseconds`);
      say(gain, mode.dataset.ratio);
      race();
    });
  }

  if (reduced) return;

  again.hidden = false;
  again.addEventListener('click', race);

  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some(({ isIntersecting }) => isIntersecting)) return;
      observer.disconnect();
      race();
    },
    { threshold: 0.5 }
  );

  observer.observe(panel.querySelector('.lanes'));
}

if (typeof document !== 'undefined') {
  runClean(document.querySelector('#demo-clean'));
  runRace(document.querySelector('#demo-race'));
}
