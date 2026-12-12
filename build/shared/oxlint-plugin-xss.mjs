/**
 * @file eslint-plugin-xss, loaded into oxlint as a JS plugin.
 * @author The OpenINF Authors & Friends
 * @license MIT OR Apache-2.0 OR BlueOak-1.0.0
 * @module {type ES6Module} build/shared/oxlint-plugin-xss
 *
 * The plugin's rules predate ESLint's current rule API. One is a bare
 * function rather than an object with `create`, and both call context
 * methods ESLint has since moved onto `sourceCode` or removed. oxlint
 * implements the current API only, so each rule is handed a context that
 * still answers the old calls.
 */

// @ts-expect-error -- eslint-plugin-xss ships no types.
import xss from 'eslint-plugin-xss';

/** @typedef {(...args: any[]) => unknown} Method */

/**
 * Gives a current rule context the methods eslint-plugin-xss still calls.
 * @param {any} context The context oxlint passes to `create`.
 * @returns {{
 *   readonly options: unknown,
 *   report: Method,
 *   getSource: Method,
 *   getSourceCode: Method,
 *   getTokenBefore: Method,
 * }} A context that answers the old calls as well.
 */
function legacyContext(context) {
  const { sourceCode } = context;
  /** @type {Record<string, Method>} */
  const legacySourceCode = {
    getText: (node) => sourceCode.getText(node),
    // The old form returned both sides at once.
    getComments: (node) => ({
      leading: sourceCode.getCommentsBefore(node),
      trailing: sourceCode.getCommentsAfter(node),
    }),
  };

  return {
    // oxlint sets the options per file, after the context is made.
    get options() {
      return context.options;
    },
    report: (descriptor) => context.report(descriptor),
    getSource: (node) => sourceCode.getText(node),
    getSourceCode: () => legacySourceCode,
    getTokenBefore: (node, options) => sourceCode.getTokenBefore(node, options),
  };
}

/**
 * Turns one of the plugin's rules into the shape oxlint accepts.
 * @param {any} rule A function, or an object with `create`.
 * @returns {{ create: Method }} An object rule whose `create` gets the
 *   legacy context.
 */
function adapt(rule) {
  const modern = typeof rule === 'function' ? { create: rule } : rule;

  return {
    ...modern,
    meta: { schema: false, ...modern.meta },
    create: (context) => modern.create(legacyContext(context)),
  };
}

export default {
  meta: { name: 'xss' },
  rules: Object.fromEntries(
    Object.entries(xss.rules).map(([name, rule]) => [name, adapt(rule)])
  ),
};
