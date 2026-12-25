/**
 * @file Reads what the reference pages say, for the parts around the prose.
 * @author The OpenINF Authors & Friends
 * @license MIT OR Apache-2.0 OR BlueOak-1.0.0
 * @module {type ES6Module} build/shared/sdk-reference
 */

import {
  dirname as pathDirname,
  normalize as pathNormalize,
} from 'node:path/posix';
import { headingSlug } from '@openinf/portal/build/heading-slug';
import MarkdownIt, { type Token } from 'markdown-it';

/** The kinds of symbol TypeDoc files pages under, by directory. */
const KINDS = new Map([
  ['classes', 'Class'],
  ['enumerations', 'Enum'],
  ['functions', 'Function'],
  ['interfaces', 'Interface'],
  ['type-aliases', 'Type'],
  ['variables', 'Variable'],
]);

/** The marks that open a block of code. Backticks that close again are text. */
const OPENING = /^ {0,3}(`{3,}(?![^`\n]*`)|~{3,})/;

/** A line that can close one. */
const CLOSING = /^ {0,3}(`{3,}|~{3,})\s*$/;

/** The line TypeDoc writes under every signature it can place. */
const DEFINED_IN =
  /^Defined in: \[([^\]\n]+)\]\((https:\/\/github\.com\/OpenINF\/sdk\/blob\/[^()\s]+)\)\n*/gm;

/** One way of calling a function: what it takes, and what it gives back. */
export type CallSignature = { takes: string[]; gives: string };

/** Where a symbol is written, and the address of that line. */
export type SourceLine = { label: string; url: string };

/** One entry of the outline beside a page. */
export type OutlineEntry = { id: string; text: string; depth: number };

/** One symbol, as the lists and the search describe it. */
export type SymbolCard = {
  name: string;
  kind: string;
  package: string;
  source: string;
  url: string;
  summary: string;
};

/**
 * What kind of symbol a page documents, read from the directory it is in.
 * @param {string} sourcePath A slash-separated path beneath the Markdown root.
 * @returns The kind, or an empty string for an index page.
 */
export function kindOf(sourcePath: string) {
  const directory = pathDirname(sourcePath).split('/').at(-1) ?? '';

  return KINDS.get(directory) ?? '';
}

/**
 * The name in one of TypeDoc's titles. The kind in front of it is shown as a
 * label of its own, and the type parameters behind it are in the signature a
 * line below, where they are set as code and not as a headline.
 * @param {string} title A title such as `Type Alias: Guard<T = unknown>`.
 * @returns The bare name, with the parentheses a function carries.
 */
export function nameIn(title: string) {
  const name = title.replace(/^[A-Z][A-Za-z ]*: /, '');
  const generics = name.indexOf('<');

  return generics > 0 ? name.slice(0, generics) : name;
}

/**
 * Cuts a page at its blocks of code, which hold examples and signatures and
 * none of its structure. A block ends at the marks it opened with, or at more
 * of the same, so that one can show another.
 * @param {string} markdown A Markdown page.
 * @returns What is around the blocks at the even places, and each block at an
 *   odd one.
 */
function splitCode(markdown: string) {
  const parts = [''];
  let fence = '';
  const append = (line: string) => parts.push(`${parts.pop()}${line}`);

  for (const line of markdown.split(/(?<=\n)/)) {
    if (fence === '') {
      fence = OPENING.exec(line)?.[1] ?? '';
      if (fence === '') append(line);
      else parts.push(line);
    } else {
      append(line);
      if (!CLOSING.exec(line)?.[1]?.startsWith(fence)) continue;
      fence = '';
      parts.push('');
    }
  }

  return parts;
}

/**
 * Applies a change to a page and to none of its blocks of code, in which a line
 * may look like a heading or an entry and be part of an example.
 * @param {string} markdown A Markdown page.
 * @param {Function} change What to do to each run between two blocks.
 * @returns The page with the change made.
 */
export const aroundCode = (
  markdown: string,
  change: (prose: string) => string
) =>
  splitCode(markdown)
    .map((part, index) => (index % 2 === 0 ? change(part) : part))
    .join('');

/** A page without its blocks of code, for reading its structure. */
const withoutCode = (markdown: string) =>
  splitCode(markdown)
    .filter((_part, index) => index % 2 === 0)
    .join('\n');

/**
 * Takes what is about the symbol rather than part of its explanation out of
 * the body, for the line under the title: where it is written, and the release
 * it first shipped in. A member and an overload keep their own, unless it says
 * only what the page already does.
 * @param {string} markdown A page's body.
 * @returns The rest of the body and what was taken from it.
 */
export function liftFacts(markdown: string) {
  const sources: SourceLine[] = [];
  const [, firstOverload] = withoutCode(markdown).split(/^## Call Signature$/m);
  const isOverloaded = firstOverload !== undefined;

  // A signature is the block with its source right under it.
  let content = splitCode(markdown)
    .map((part, index, parts) =>
      index % 2 === 1 && parts[index + 1]?.startsWith('\nDefined in: ')
        ? part.replace(/^```ts\n/, '```ts signature\n')
        : part
    )
    .join('');

  content = aroundCode(content, (prose) =>
    prose.replace(DEFINED_IN, (_whole, label: string, url: string) => {
      sources.push({ label, url });
      if (sources.length === 1) return '';
      // Overloads share a source where only the function itself is linked.
      if (isOverloaded && url === sources[0]?.url) return '';
      const file = label.slice(label.lastIndexOf('/') + 1);

      return `<p class="sdk-api-source"><a href="${url}">${file}</a></p>\n\n`;
    })
  );

  const releases = [
    ...withoutCode(content).matchAll(/^(#{2,3}) Since\n\n([^\n]+)$/gm),
  ];
  const first = releases[0]?.[2];
  // The first overload speaks for those that name no release, and for the
  // symbol unless another names a different one.
  const isShared =
    firstOverload?.includes('\n### Since\n') === true &&
    releases.every(([, , release]) => release === first);
  const since =
    releases.find(([, level]) => level === '##')?.[2] ??
    (isShared ? first : undefined) ??
    '';

  content = aroundCode(content, (prose) =>
    prose.replace(/^#{2,6} Since\n\n([^\n]+)\n*/gm, (whole, release: string) =>
      release === since ? '' : whole
    )
  );

  return { content, since, source: sources[0] };
}

/** How settled a symbol is, for one that is not simply stable. */
export type Stability = '' | 'Deprecated' | 'Experimental';

/** The line TypeDoc writes above the explanation of an experimental symbol. */
const EXPERIMENTAL = /^\*\*`Experimental`\*\*\n*/m;

/** What a symbol says of its deprecation, with the heading above it. */
const DEPRECATED = /^(#{2,3}) Deprecated\n\n((?:(?!#)[^\n]+\n?)+)\n*/gm;

/**
 * Takes out of the body that a symbol is deprecated or experimental, for a
 * notice above everything else. TypeDoc puts the one under the parameters,
 * where it is found too late, and the other where the explanation begins. What
 * holds for a single member or overload stays with it.
 * @param {string} markdown A page's body.
 * @returns The rest of the body, how settled the symbol is, and the notice, in
 *   Markdown.
 */
export function liftStability(markdown: string): {
  content: string;
  stability: Stability;
  notice: string;
} {
  const overloads = withoutCode(markdown)
    .split(/^## Call Signature$/m)
    .slice(1);
  const total = overloads.length || 1;
  const level = overloads.length > 0 ? '###' : '##';

  const notes: string[] = [];
  const withoutNotes = splitCode(markdown)
    .map((part, index, parts) =>
      index % 2 === 1
        ? part
        : part.replace(DEPRECATED, (whole, marks, note, at) => {
            // A note of more than one paragraph, or with code in it, is not
            // whole without the rest, so it stays where it is.
            const rest = part.slice(at + whole.length);
            const isWhole =
              /^#{1,6} /.test(rest) ||
              (rest === '' && index === parts.length - 1);
            if (marks !== level || !isWhole) return whole;
            notes.push(note.trim());
            return '';
          })
    )
    .join('');
  const [note] = notes;

  if (
    note !== undefined &&
    notes.length === total &&
    notes.every((other) => other === note)
  ) {
    return {
      content: withoutNotes,
      stability: 'Deprecated',
      notice: `**Deprecated.** ${note}`,
    };
  }

  // Notes that cannot be moved are pointed to, so that the page still opens
  // on the fact.
  const headings = [
    ...withoutCode(markdown).matchAll(/^(#{2,3}) Deprecated$/gm),
  ].filter(([, marks]) => marks === level);
  if (headings.length === total) {
    return {
      content: markdown,
      stability: 'Deprecated',
      notice:
        '**Deprecated.** What to use instead is under ' +
        '[Deprecated](#deprecated).',
    };
  }

  // Past the first heading, the line is about a member.
  const isExperimental = (part: string) =>
    EXPERIMENTAL.test(part.split(/^#{2,3} /m)[0] ?? '');
  const parts = overloads.length > 0 ? overloads : [withoutCode(markdown)];

  if (parts.every(isExperimental)) {
    let left = total;
    const content = aroundCode(markdown, (prose) =>
      prose.replace(new RegExp(EXPERIMENTAL, 'gm'), (whole) => {
        left -= 1;
        return left < 0 ? whole : '';
      })
    );

    return {
      content,
      stability: 'Experimental',
      notice:
        '**Experimental.** This may change or be removed in any release, ' +
        'minor and patch releases included.',
    };
  }

  return { content: markdown, stability: '', notice: '' };
}

/**
 * Tells the ways of calling one function apart. TypeDoc heads every one of
 * them "Call Signature", which in an outline is the same entry six times.
 * @param {string} markdown A page's body.
 * @returns The body with its overloads numbered, if it has more than one.
 */
export function numberOverloads(markdown: string) {
  const heading = /^## Call Signature$/gm;
  const total = withoutCode(markdown).match(heading)?.length ?? 0;
  let count = 0;

  return total < 2
    ? markdown
    : aroundCode(markdown, (prose) =>
        prose.replace(heading, () => {
          count += 1;
          return `## Overload ${count} of ${total}`;
        })
      );
}

/** Whether what follows a piece of text has a backslash of its own. */
const isEscapedAfter = (text: string) => {
  let count = 0;
  while (text.at(-1 - count) === '\\') count += 1;
  return count % 2 === 1;
};

/**
 * Cuts inline Markdown at its code, which ends at as many backticks as it
 * began with.
 * @param {string} text Inline Markdown.
 * @returns The prose at the even places, and code with its marks at the odd.
 */
function splitInline(text: string) {
  const parts = [''];
  let mark = '';

  const pieces = text.split(/(`+)/);
  for (const [index, piece] of pieces.entries()) {
    const isMark = index % 2 === 1;
    const isOpening =
      isMark &&
      mark === '' &&
      !isEscapedAfter(pieces[index - 1] ?? '') &&
      pieces.includes(piece, index + 1);
    if (isOpening) {
      mark = piece;
      parts.push(piece);
      continue;
    }
    parts.push(`${parts.pop()}${piece}`);
    if (isMark && piece === mark) {
      mark = '';
      parts.push('');
    }
  }

  return parts;
}

/** Reads inline Markdown by the rules the pages are rendered by. */
const parser = new MarkdownIt({ html: true });

/** The text in a run of tokens, without the tags TypeDoc writes. */
const textOf = (tokens: readonly Token[]): string =>
  tokens
    .map(({ type, content, children }) => {
      if (type === 'softbreak' || type === 'hardbreak') return ' ';
      if (type === 'image') return textOf(children ?? []);
      const isTag =
        type === 'html_inline' && /^<\/?(?:a|code)[\s>]/.test(content);

      return isTag ? '' : content;
    })
    .join('');

/**
 * Drops Markdown's marks and the tags TypeDoc writes, leaving the text.
 * @param {string} markdown Inline Markdown.
 * @returns What a reader would see of it.
 */
export const plainText = (markdown: string) =>
  parser
    .parseInline(markdown, {})
    .map(({ children }) => textOf(children ?? []))
    .join('')
    .replace(/\s+/g, ' ')
    .trim();

/** The end of a sentence with another after it, and not of an abbreviation. */
const SENTENCE_END =
  /(?<!\b(?:[Ee]\.g|[Ii]\.e|cf|vs))[.!?] (?=[*_]*[-A-Z\d`])/g;

/**
 * The first sentence of a page, which is what stands for it in a list.
 * @param {string} markdown A page's body, without its title.
 * @returns One sentence of inline Markdown with its links undone, since a list
 *   entry is a link already, or an empty string when the page opens on none.
 */
export function summaryOf(markdown: string) {
  const paragraph = withoutCode(markdown)
    // What stands under "Returns" or "Since" says nothing of the whole.
    .split(/^(?=#{1,6} )/m)
    .filter((part) =>
      /^(?!#{1,6} )|^#+ (?:Call Signature|Overload \d+ of \d+)\n/.test(part)
    )
    .join('\n\n')
    .replace(/^Defined in: .*$/gm, '')
    .replace(/^<p class="sdk-api-source">.*$/gm, '')
    .replace(/^\*\*`Experimental`\*\*$/gm, '')
    // A line across the page.
    .replace(/^([-*_])(?: *\1){2,} *$/gm, '')
    // A list needs no empty line before it, if it counts from one.
    .split(/\n{2,}|\n(?=(?:[-*+]|1[.)]) )/)
    .map((block) => block.trim())
    .find(
      (block) => block !== '' && !/^(?:#|\||[-*+] |\d+[.)] |>)/.test(block)
    );
  if (paragraph === undefined) return '';

  // Brackets in code are kept out of the way while the links are undone.
  const covered = splitInline(paragraph.replace(/\s+/g, ' '))
    .map((part, index) =>
      index % 2 === 0
        ? part
        : part
            .replaceAll('&', '&amp;')
            .replaceAll('[', '&#91;')
            .replaceAll(']', '&#93;')
    )
    .join('')
    // A link or an image, past what is escaped.
    .replace(
      /\\.|!?\[((?:\\.|[^[\]\\])*)\]\((?:\\.|[^()\\])*\)/g,
      (whole, label: string | undefined) => label ?? whole
    );
  const line = splitInline(covered)
    .map((part, index) =>
      index % 2 === 0
        ? part
        : part
            .replaceAll('&#91;', '[')
            .replaceAll('&#93;', ']')
            .replaceAll('&amp;', '&')
    )
    .join('');

  // A sentence ends where another begins. One cut inside code or emphasis would
  // leave a mark without its other half, and read differently.
  const text = plainText(line);
  for (const { index: at } of line.matchAll(SENTENCE_END)) {
    const sentence = line.slice(0, at + 1);
    if (text.startsWith(plainText(sentence))) return sentence;
  }

  return line.replace(/:$/, '.');
}

/**
 * Every way a page says its function can be called.
 * @param {string} markdown A function's page.
 * @returns One signature per overload, with the types as plain text.
 */
export function callSignatures(markdown: string): CallSignature[] {
  return withoutCode(markdown)
    .split(/^## (?:Call Signature|Overload \d+ of \d+)$/m)
    .filter((part) => /^#{2,3} Returns$/m.test(part))
    .map((part) => {
      const [, table = ''] =
        part.match(/^#{2,3} Parameters\n\n((?:\|.*\n?)+)/m) ?? [];
      const [, gives = ''] =
        part.match(/^#{2,3} Returns\n\n((?:.+\n?)+)/m) ?? [];
      const takes = table
        .trim()
        .split('\n')
        .slice(2)
        // A cell has every bar in it escaped, and one in code as well.
        .map((row) =>
          plainText((row.split(/(?<!\\)\|/)[2] ?? '').replaceAll('\\|', '|'))
        );

      return { takes, gives: plainText(gives) };
    });
}

/**
 * The members a class or an interface declares itself. An inherited one is
 * found under the symbol it is inherited from.
 * @param {string} markdown A page's body.
 * @returns Each member's name, anchor and summary.
 */
export function membersOf(markdown: string) {
  const members: {
    name: string;
    anchor: string;
    summary: string;
    calls: CallSignature[];
  }[] = [];
  const seen = new Set<string>();

  for (const section of withoutCode(markdown).split(/^## /m)) {
    if (!/^(?:Accessors|Methods|Properties)\n/.test(section)) continue;

    for (const part of section.split(/^### /m).slice(1)) {
      const [heading = '', ...rest] = part.split('\n');
      const body = rest.join('\n');
      const name = plainText(heading);
      const anchor = headingSlug(name);
      if (seen.has(anchor) || /^#### Inherited from$/m.test(body)) continue;

      seen.add(anchor);
      members.push({
        name: name.replace(/\?$/, ''),
        anchor,
        summary: plainText(summaryOf(body)),
        // A method is laid out as a function is, two headings further down.
        calls: callSignatures(body.replace(/^##(?=##)/gm, '')),
      });
    }
  }

  return members;
}

/**
 * Where a page's links lead, by the name they are written on.
 * @param {string} markdown A page as TypeDoc wrote it.
 * @param {string} sourcePath The page's path beneath the Markdown root.
 * @param {Map<string, string>} urls Public URLs keyed by source path.
 * @returns The address of every type the page's own tables link to.
 */
export function linkedTypes(
  markdown: string,
  sourcePath: string,
  urls: Map<string, string>
) {
  const types = new Map<string, string>();

  for (const [, name = '', target = ''] of markdown.matchAll(
    /\[`?([A-Za-z_$][\w$]*)`?\]\(([^()\s#]+\.md)\)/g
  )) {
    const url = urls.get(pathNormalize(`${pathDirname(sourcePath)}/${target}`));
    if (url !== undefined) types.set(name, url);
  }

  return types;
}

/**
 * Where the names a page's examples import are documented.
 * @param {string} markdown A page as TypeDoc wrote it.
 * @param {Map<string, string>} exports Addresses keyed by package and name.
 * @returns The address of every imported name that has a page.
 */
export function importedNames(markdown: string, exports: Map<string, string>) {
  const names = new Map<string, string>();
  const ambiguous = new Set<string>();

  for (const [, list = '', from = ''] of markdown.matchAll(
    /^import (?:type )?\{([^{}]*)\} from ["']([^"']+)["'];?$/gm
  )) {
    for (const entry of list.split(',')) {
      const [name = '', local = name] = entry
        .trim()
        .replace(/^type /, '')
        .split(' as ');
      const url = exports.get(`${from} ${name}`);
      // Two examples may import one name from two packages. The page has one
      // list for both, so such a name leads nowhere.
      if (url === undefined || (names.get(local) ?? url) !== url) {
        ambiguous.add(local);
      } else {
        names.set(local, url);
      }
    }
  }

  for (const name of ambiguous) names.delete(name);

  return names;
}

/**
 * One symbol's entry in a list.
 * @param {SymbolCard} card The symbol.
 * @param {string} link The Markdown link to it.
 * @param {string} [note] Something to add after its name.
 * @returns A Markdown list item.
 */
export function listEntry(card: SymbolCard, link: string, note = '') {
  const kind = card.kind === '' ? 'Package' : card.kind;

  return (
    `- <span class="sdk-api-symbol sdk-kind-${kind.toLowerCase()}">` +
    `${link}${note}</span> ` +
    `<span class="sdk-api-summary">${card.summary}</span>`
  );
}

/**
 * Writes the symbols a page lists with what each one is and does, which the
 * bare list of links TypeDoc writes leaves a reader to open them all to learn.
 * @param {string} markdown A page's body, with TypeDoc's links in it.
 * @param {string} sourcePath The page's path beneath the Markdown root.
 * @param {Map<string, SymbolCard>} cards Every symbol, keyed by source path.
 * @returns The body with a kind and a summary on every entry that has them.
 */
export function describeLists(
  markdown: string,
  sourcePath: string,
  cards: Map<string, SymbolCard>
) {
  return aroundCode(markdown, (prose) =>
    prose.replace(
      /^- (\[[^[\]]+\]\(([^()\s]+\.md)\))$/gm,
      (whole, link: string, target: string) => {
        const card = cards.get(
          pathNormalize(`${pathDirname(sourcePath)}/${target}`)
        );

        return card === undefined ? whole : listEntry(card, link);
      }
    )
  );
}

/** Text as it may stand in an attribute or an element. */
const escapeHtml = (text: string) =>
  text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

/** What ends in the dot before a member, and not in the three of a spread. */
const MEMBER = /(?<!\.\.)\.$/;

/**
 * Links names within one highlighted block to their pages.
 * @param {string} html The block's contents, as Prism marked them up.
 * @param {Map<string, string>} links Addresses keyed by name.
 * @returns The same block with those names linked.
 */
function linkNames(html: string, links: Map<string, string>) {
  // How many of the open spans are a comment or a string, inside which a
  // name is a word like any other.
  const spans: boolean[] = [];
  const parts = html.split(/(<[^<>]+>)/);

  // Prism puts a dot or a colon in a span of its own, so what stands beside a
  // name is often on the far side of a tag.
  const isText = (part: string) => part !== '' && !part.startsWith('<');
  const following: string[] = [];
  // Two of them, as an optional key has its question mark in one as well.
  let next: string[] = [];
  for (const part of parts.toReversed()) {
    following.unshift(next.join(''));
    if (isText(part)) next = [part, ...next].slice(0, 2);
  }
  let previous = '';

  return parts
    .map((part, index) => {
      if (part.startsWith('</')) {
        spans.pop();
        return part;
      }
      if (part.startsWith('<')) {
        spans.push(/ (?:comment|string|template-string)\b/.test(part));
        return part;
      }
      const before = previous;
      const after = following[index] ?? '';
      if (part !== '') previous = part;
      if (spans.includes(true)) return part;

      return part.replace(
        /(?<![\w$.&])[A-Za-z_$][\w$]*(?![\w$]|\??:)/g,
        (name, offset: number) => {
          const url = links.get(name);
          const isMember = offset === 0 && MEMBER.test(before);
          const isKey =
            offset + name.length === part.length && /^\??:/.test(after);

          return url === undefined || isMember || isKey
            ? name
            : `<a href="${escapeHtml(url)}">${name}</a>`;
        }
      );
    })
    .join('');
}

/** The end of a code block. */
const CODE_BLOCK_END = /<\/code><\/pre>/;

/** The start of a code block, and the class that marks a signature. */
const CODE_BLOCK =
  /^<pre( class="sdk-api-signature")?><code class="language-ts">/;

/**
 * Links the names in a page's code to the pages that document them: the types
 * in a signature, and whatever an example imports.
 * @param {string} html A sanitized page body.
 * @param {Record<string, string>} types Addresses for a signature's types.
 * @param {Record<string, string>} names Addresses for an example's imports.
 * @returns The page with those names linked.
 */
export function linkCode(
  html: string,
  types: Record<string, string> = {},
  names: Record<string, string> = {}
) {
  const forTypes = new Map(Object.entries(types));
  const forNames = new Map(Object.entries(names));

  return html
    .split(/(?=<pre[ >])/)
    .map((part) => {
      const open = CODE_BLOCK.exec(part);
      const end = part.search(CODE_BLOCK_END);
      if (open === null || end === -1) return part;

      const start = open[0].length;
      const linked = linkNames(
        part.slice(start, end),
        open[1] === undefined ? forNames : forTypes
      );
      return `${open[0]}${linked}${part.slice(end)}`;
    })
    .join('');
}

/** The start of a link. */
const LINK = /<a /;

/**
 * The start of a heading with an anchor. The sanitizer writes nothing else on
 * it, and Markdown lets it take the focus.
 */
const HEADING = /^<h([2-4]) id="([^"]*)"[^>]*>/;

/** A stretch of a page that a heading opens. */
type Section = { level: string; id: string; text: string; rest: string };

/** The place before each heading that has an anchor. */
const BEFORE_HEADING = /(?=<h[2-4] id=")/;

/**
 * Reads a stretch of a page, cut before each heading that has an anchor. The
 * end of the heading is looked for in its own stretch alone, so the work grows
 * with the page and no faster.
 * @param {string} part The stretch.
 * @returns Its parts, or the stretch as it stands if no heading opens it.
 */
function sectionOf(part: string): Section | string {
  const [open = '', level = '', id = ''] = HEADING.exec(part) ?? [];
  const close = `</h${level}>`;
  const end = part.indexOf(close);
  if (open === '' || end === -1) return part;
  return {
    level,
    id,
    text: part.slice(open.length, end),
    rest: part.slice(end + close.length),
  };
}

/**
 * Drops the tags from a piece of HTML. No `<` is left in what it returns.
 * @param {string} html The HTML, with its text escaped.
 * @returns The text, still escaped.
 */
function withoutTags(html: string) {
  const [first = '', ...others] = html.split('<');
  return [
    first,
    ...others.map((part) => part.slice(part.indexOf('>') + 1)),
  ].join('');
}

/**
 * Makes each heading a link to itself, so that its address can be copied. One
 * that already holds a link is left alone, as a link cannot hold another.
 * @param {string} html A sanitized page body.
 * @returns The page with its headings linked.
 */
export function linkHeadings(html: string) {
  return html
    .split(BEFORE_HEADING)
    .map(sectionOf)
    .map((section) => {
      if (typeof section === 'string') return section;
      const { level, id, text, rest } = section;
      const inside = LINK.test(text)
        ? text
        : `<a class="sdk-api-anchor" href="#${id}">${text}</a>`;
      return `<h${level} id="${id}">${inside}</h${level}>${rest}`;
    })
    .join('');
}

/** What an overload is made of, which says nothing in an outline. */
const PARTS = new Set([
  'Example',
  'Parameters',
  'Returns',
  'See',
  'Since',
  'Throws',
  'Type Parameters',
]);

/**
 * The outline of a page: its sections, and the members or the subsections
 * under each.
 * @param {string} html A sanitized page body.
 * @returns The headings to list, with their text already escaped.
 */
export function outlineOf(html: string): OutlineEntry[] {
  // A property may be called what a part of an overload is.
  let isInOverload = false;

  return html
    .split(BEFORE_HEADING)
    .map(sectionOf)
    .filter((section) => typeof section !== 'string')
    .map(({ level, id, text }) => ({
      id,
      text: withoutTags(text).trim(),
      depth: Number(level) - 1,
    }))
    .filter(({ depth, text }) => {
      if (depth === 1) isInOverload = /^Overload \d+ of \d+$/.test(text);
      return depth === 1 || (depth === 2 && !(isInOverload && PARTS.has(text)));
    });
}
