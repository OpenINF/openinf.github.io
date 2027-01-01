/**
 * @file Process health files for website use (inspired by jekyll/jekyll SLOCs).
 * @author The OpenINF Authors & Friends
 * @see https://github.com/jekyll/jekyll/blob/dbbfc5d48c81cf424f29c7b0eebf10886bc99904/Rakefile#L94
 * @module {ES6Module} build/tasks/compile/siteify-health-files
 */

// -----------------------------------------------------------------------------
// Requirements
// -----------------------------------------------------------------------------

import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import nodePath from 'node:path';
import { GhFileImporter } from '@openinf/gh-file-importer';
import { contentHash, HEALTH_FILES } from '@openinf/portal/build/health-files';

const require = createRequire(import.meta.url);
const { dump } = require('js-yaml');

const ghFileImporterOptions = {
  destDir: tmpdir(),
  log: require('console-log-level')({ level: 'info' }),
};

const ghFileImporter = new GhFileImporter(ghFileImporterOptions);

const healthFiles = HEALTH_FILES.map(({ name }) => name);

const alignClasses = {
  left: 'text-start',
  center: 'text-center',
  right: 'text-end',
};

// Only on these elements does `align` mean text alignment. On an image or a
// table it floats or centers the box instead, which the site has no utility
// class for, so those tags keep the attribute.
const textAlignElements = new Set([
  'div',
  'p',
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'tr',
  'td',
  'th',
  'thead',
  'tbody',
  'tfoot',
]);

// Code in the markdown is shown as written, so the rewrite steps over fenced
// blocks, indented blocks and code spans. They come first in the pattern, so
// a tag inside one is consumed as part of the code and never matched alone.
const codeOrTag = new RegExp(
  [
    // A fenced block, closed by a fence of the same character and at least
    // the same length, or running to the end of the file.
    String.raw`^ {0,3}(\`{3,}|~{3,})[^\n]*\n[\s\S]*?(?:^ {0,3}\1(?:(?<=\`)\`*|(?<=~)~*)[ \t]*$|(?![\s\S]))`,
    // An indented block, which needs a blank line before it unless it opens
    // the document.
    String.raw`(?:(?<![\s\S])|(?:^|\n)[ \t]*\n)(?:(?: {4}|\t)[^\n]*(?:\n|$)|[ \t]*\n(?= {4}|\t))+`,
    // A code span, opened by a whole run of backticks and closed by a run of
    // the same length.
    String.raw`(?<!\`)(\`+)(?!\`)[\s\S]*?[^\`]\2(?!\`)`,
    // An opening tag and its attributes.
    String.raw`<([a-z][\w-]*)((?:\s+[^\s"'=<>/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>\`]+))?)*)(\s*\/?)>`,
  ].join('|'),
  'gim'
);

// -----------------------------------------------------------------------------
// Helpers
// -----------------------------------------------------------------------------

const importHealthFiles = async () => {
  for (const healthFile of healthFiles) {
    await ghFileImporter.importContents('OpenINF', '.github', healthFile);
  }
};

/**
 * Verifies that the community health file exists, and returns its contents.
 * @param {string} file
 * @returns {string}
 */
const getHealthFileContents = (file: string) => {
  const healthFilePath = nodePath.join(ghFileImporterOptions.destDir, file);

  if (!existsSync(healthFilePath)) {
    throw new Error(`You seem to have misplaced your ${file} file. I can haz?`);
  }

  return readFileSync(healthFilePath, 'utf8');
};

/**
 * Add site metadata to document frontmatter and copy to collection dir.
 * @param {string} file
 * @param {string} destDir
 * @param {!(Object | undefined)} frontmatterOverrides
 */
const siteifyFile = (
  file: string,
  destDir: string,
  frontmatterOverrides = {}
) => {
  let title = '';
  let healthFileContents = getHealthFileContents(file);
  // Which version this copy was made from, for `verify.vendored` to compare.
  const upstream = contentHash(healthFileContents);

  try {
    const heading = healthFileContents.match(/^#{1,2} (.*)$/m);

    if (heading === null) throw new Error(`${file} opens with no heading`);

    title = heading[1];
    // Lifting the title out leaves the layout to render it, so it goes. Only
    // the first heading does: with a `g` flag, every section heading at these
    // levels would go with it.
    healthFileContents = healthFileContents.replace(/^#{1,2} (.*)\n\n/m, '');
  } catch {
    let tokens = nodePath.basename(file, '.md').toLowerCase().split('_');
    tokens = tokens.map((value) => {
      return `${String(value.charAt(0).toUpperCase()).concat(value.slice(1))}`;
    });
    title = tokens.join(' ');
  }
  // GitHub strips style and class from the markdown it renders, which leaves
  // the obsolete `align` attribute as the only way a health file can center
  // a line there. On the site the same thing is a utility class.
  // The tag's attributes are split out one by one, so text inside another
  // attribute's quoted value is never mistaken for `align`. Other
  // attributes stay as written, and a class the tag already has gains the
  // utility class rather than being replaced.
  healthFileContents = healthFileContents.replace(
    codeOrTag,
    (
      match: string,
      _fence: string | undefined,
      _ticks: string | undefined,
      name: string | undefined,
      attributes: string | undefined,
      end: string | undefined
    ) => {
      if (name === undefined || attributes === undefined) return match;
      if (!textAlignElements.has(name.toLowerCase())) return match;
      const parts = [
        ...attributes.matchAll(
          // Starts only where a run of blanks starts. Tried from inside the
          // run as well, `\s+` scans the rest of it again each time, so a long
          // run that no attribute follows takes quadratic time.
          /(?<!\s)\s+([^\s"'=<>/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g
        ),
      ].map(([raw, key, ...values]) => ({
        raw,
        key: key.toLowerCase(),
        value: values.find((value) => value !== undefined) ?? '',
      }));
      const align = parts.find((part) => part.key === 'align');
      const alignValue = align?.value.toLowerCase() ?? '';
      const alignClass = Object.hasOwn(alignClasses, alignValue)
        ? alignClasses[alignValue as keyof typeof alignClasses]
        : undefined;
      if (!alignClass) return match;
      const kept = parts.filter((part) => part !== align);
      const classPart = kept.find((part) => part.key === 'class');
      if (classPart) {
        const merged = `${classPart.value} ${alignClass}`.trim();
        const quote = merged.includes('"') ? "'" : '"';
        classPart.raw = ` class=${quote}${merged}${quote}`;
      } else {
        kept.unshift({
          raw: ` class="${alignClass}"`,
          key: 'class',
          value: '',
        });
      }
      return `<${name}${kept.map((part) => part.raw).join('')}${end}>`;
    }
  );
  const slug = nodePath.basename(file, '.md').toLowerCase().replace(/_/g, '-');
  // The trailing slash matters: without it Eleventy writes an extensionless
  // file rather than `<permalink>/index.html`, which it treats as fatal.
  let frontmatter = {
    title,
    permalink: `/docs/${slug}/`,
    note: `This file is autogenerated. Edit ${file} instead.`,
    upstream,
  };
  frontmatter = { ...frontmatter, ...frontmatterOverrides };
  healthFileContents = `---\n${dump(frontmatter)}---\n\n${healthFileContents}`;
  writeFileSync(`${destDir}/${slug}.md`, healthFileContents);
};

// -----------------------------------------------------------------------------
// Main
// -----------------------------------------------------------------------------

await importHealthFiles();

for (const value of healthFiles) {
  switch (value) {
    case 'CODE_OF_CONDUCT.md':
      siteifyFile(value, 'collections/_docs', {
        title: 'OpenINF Code of Conduct',
        description:
          'Respect people, their identities, their culture, and their work. ' +
          'Listen before responding.',
        order: 2,
        editable: false,
      });
      break;
    case 'CONTRIBUTING.md':
      siteifyFile(value, 'collections/_docs', {
        title: 'Contributing to OpenINF',
        description:
          'How issues get claimed, what makes a pull request easy to merge, ' +
          'and the sign-off every contribution carries.',
        order: 1,
        permalink: '/docs/dev/internals/contributing/',
      });
      break;
    case 'SECURITY.md': {
      siteifyFile(value, 'collections/_docs', {
        title: 'OpenINF Security Policies',
        description: 'How to report a vulnerability privately.',
        order: 4,
        permalink: '/docs/dev/internals/security/',
      });
      break;
    }
    case 'SUPPORT.md':
      siteifyFile(value, 'collections/_docs', {
        title: 'Support • Frequently Asked Questions',
        description: 'Where to ask, in the order worth trying.',
        order: 3,
        permalink: '/docs/dev/faq/support/',
      });
      break;
    case 'VISION.md':
      siteifyFile(value, 'collections/_pages', {
        title: 'OpenINF Vision',
        description:
          "OpenINF's vision: software that shows its work through self-explaining type guards, signed change receipts, and verifiable releases.",
        permalink: '/about/vision/',
        layout: 'deep-page',
      });
      break;
    default:
      throw new Error(`${value} has no destination configured`);
  }
}
