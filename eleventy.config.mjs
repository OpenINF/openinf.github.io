import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { readdir, readFile, unlink, writeFile } from 'node:fs/promises';
import { extname, join, parse as pathParse } from 'node:path';
import { pathToFileURL } from 'node:url';
import { EleventyI18nPlugin } from '@11ty/eleventy';
import { PATHS } from '@openinf/portal/build/constants';
import { headingSlug } from '@openinf/portal/build/heading-slug';
import { hasViewBox, replaceInlineSvg } from '@openinf/portal/build/inline-svg';
import { sanitizeSdkHtml } from '@openinf/portal/build/sdk-docs';
import {
  linkCode,
  linkHeadings,
  outlineOf,
} from '@openinf/portal/build/sdk-reference';
import {
  layOutSocialCard,
  renderSocialCard,
  socialCardName,
} from '@openinf/portal/build/social-card';
import autoprefixer from 'autoprefixer';
import cssnano from 'cssnano';
import { minify as minifyHtml } from 'html-minifier-terser';
import markdownItAnchor from 'markdown-it-anchor';
import markdownItFootnote from 'markdown-it-footnote';
import markdownItGitHubAlerts from 'markdown-it-github-alerts';
import postcss from 'postcss';
import Prism from 'prismjs';
import loadPrismLanguages from 'prismjs/components/index.js';
import { compileString } from 'sass';
import { optimize as optimizeSvg } from 'svgo';
import { minify as minifyJs } from 'terser';

// Highlighting happens here rather than in the browser: a page is static by
// the time it is served, and shipping a highlighter to run over it again would
// be work done twice. Grammars are loaded once, at build time.
//
// Only what the site's own pages and the SDK's generated corpus actually use.
// Prism resolves `ts`, `js`, `sh` and `shell` through its own aliases, so this
// is a list of grammars rather than of the flags a fence may carry.
loadPrismLanguages([
  'bash',
  'diff',
  'json',
  'jsx',
  'markdown',
  'markup',
  'shell-session',
  'typescript',
  'yaml',
]);

// Prism has no `console`; a prompt-and-output block is `shell-session` to it.
const PRISM_ALIASES = new Map([['console', 'shell-session']]);

// Every grammar that got loaded, by name, aliases included. A map rather than
// `Prism.languages` itself, because looking a flag up on that object reaches
// its prototype as readily as its grammars: a block flagged `constructor`
// would find `Object`'s and be handed to the tokenizer as if it were one. The
// three helpers Prism keeps alongside the grammars are functions, and drop out
// on the same test.
const PRISM_GRAMMARS = new Map(
  Object.entries(Prism.languages).filter(
    ([, grammar]) => typeof grammar === 'object'
  )
);

/**
 * Marks up one fenced block, or gives markdown-it nothing and lets it escape
 * the code itself. An unknown flag is not an error here: `text` is a fence
 * with nothing to highlight, and the generated corpus carries flags from
 * declarations this repository does not write.
 * @param {string} code The block's contents.
 * @param {string} flag Its info string.
 * @param {string} attributes What follows the flag. The SDK import marks each
 *   signature there, which the page then draws and links apart from examples.
 * @returns {string} Highlighted HTML, or an empty string.
 */
const highlight = (code, flag, attributes) => {
  const language = PRISM_ALIASES.get(flag) ?? flag;
  const grammar = PRISM_GRAMMARS.get(language);

  if (grammar === undefined) return '';
  // Prism escapes the code as it marks it up, and a flag that names a grammar
  // is one of the names above.
  const highlighted = Prism.highlight(code, grammar, language);
  if (attributes !== 'signature') return highlighted;

  return /* safe */ [
    `<pre class="sdk-api-signature"><code class="language-${flag}">`,
    highlighted,
    '</code></pre>',
  ].join('');
};

// skipcq: JS-0116
export default async function (eleventyConfig) {
  const isProduction = process.env.ELEVENTY_ENV === 'production';
  // This registers a sanitizer callback, not a value containing HTML.
  // eslint-disable-next-line xss/no-mixed-html
  eleventyConfig.addFilter('sanitizeSdkHtml', sanitizeSdkHtml);
  eleventyConfig.addFilter('linkSdkCode', linkCode);
  eleventyConfig.addFilter('linkSdkHeadings', linkHeadings);
  eleventyConfig.addFilter('sdkOutline', outlineOf);
  // For code in an HTML page, which never passes through markdown-it.
  eleventyConfig.addFilter('highlightCode', (code, flag) =>
    highlight(code, flag)
  );

  // For Markdown that arrives as data, such as the SDK's changelogs.
  let renderMarkdown = () => '';
  eleventyConfig.addFilter('markdown', (text) => renderMarkdown(text));

  // Drawing is the slow part of a build, and a rebuild while serving would
  // otherwise draw every page again.
  const drawnCards = new Set();

  eleventyConfig.addFilter('socialCard', (title, line) => {
    const layout = layOutSocialCard({ title, line: line ?? '' });
    const folder = join(PATHS.eleventyAssetsDir, PATHS.imageFolder, 'cards');
    const name = socialCardName(layout);

    if (!drawnCards.has(name)) {
      const output = join(eleventyConfig.directories.output, folder);

      mkdirSync(output, { recursive: true });
      writeFileSync(join(output, name), renderSocialCard(layout));
      drawnCards.add(name);
    }

    return `/${folder}/${name}`;
  });

  eleventyConfig.amendLibrary('md', (md) => {
    renderMarkdown = (text) => md.render(text);
    md.set({ highlight });
    md.use(markdownItAnchor, { slugify: headingSlug });
    md.use(markdownItFootnote);
    // The plugin wraps the notes in a <section> with no heading, which leaves
    // an unnamed section in the outline. GitHub answers the same thing with a
    // heading only a screen reader announces, and so does this.
    const footnotesOpenHtml = '<section class="footnotes">\n';
    const footnotesHeadingHtml = '<h2 class="visually-hidden">Footnotes</h2>\n';
    const openFootnotes = md.renderer.rules.footnote_block_open;
    md.renderer.rules.footnote_block_open = (...args) =>
      /* safe */ openFootnotes(...args).replace(
        footnotesOpenHtml,
        footnotesOpenHtml + footnotesHeadingHtml
      );
    // `> [!NOTE]` and the rest become a titled callout rather than a
    // blockquote opening on the literal marker. The icons it ships with come
    // through as well; _docs-page.scss draws them in the title's own color.
    md.use(markdownItGitHubAlerts);
  });

  // When a page last changed, read from git rather than the file's mtime,
  // which a checkout sets to the moment it ran. A shallow clone holds one
  // commit and would date every page to the build, so it reports nothing
  // instead and the layouts leave the line off.
  const gitIsShallow = (() => {
    try {
      return (
        execFileSync('git', ['rev-parse', '--is-shallow-repository'], {
          encoding: 'utf8',
          stdio: ['ignore', 'pipe', 'ignore'],
        }).trim() === 'true'
      );
    } catch {
      return true;
    }
  })();

  const lastChanged = new Map();
  eleventyConfig.addFilter('gitLastUpdated', (inputPath) => {
    if (gitIsShallow || !inputPath) return null;
    const file = String(inputPath).replace(/^\.\//, '');
    if (!lastChanged.has(file)) {
      let iso = '';
      try {
        iso = execFileSync('git', ['log', '-1', '--format=%cI', '--', file], {
          encoding: 'utf8',
          stdio: ['ignore', 'pipe', 'ignore'],
        }).trim();
      } catch {
        iso = '';
      }
      lastChanged.set(file, iso ? new Date(iso) : null);
    }

    return lastChanged.get(file);
  });

  // The trail to a page, built from somewhere a reader can actually go
  // rather than from the slashes in its URL. `/docs/handbook/style/colons/`
  // has no page at `/docs/handbook/` or `/docs/handbook/style/`, so a trail
  // split off the URL would link twice into nothing, and a post's date
  // directories would do it three times. A step appears here only if a page
  // sits at that URL, or `_data/sections.json` names somewhere else it can
  // point. The trail always terminates at the front page, and stops short of
  // the page it is on, whose title is the heading directly below it.
  eleventyConfig.addFilter('breadcrumb', (url, all, sections) => {
    if (typeof url !== 'string' || url === '/') return [];

    const titles = new Map(
      (all ?? [])
        .filter((item) => item?.url && item.data?.title)
        .map((item) => [item.url, item.data.title])
    );
    // Keyed lookup by name, so a segment called `__proto__` finds nothing
    // rather than the object prototype.
    const named = new Map(Object.entries(sections ?? {}));
    // The front page is titled for its own heading, not for this list.
    const trail = [{ title: 'Home', url: '/' }];
    const parts = url.split('/').filter(Boolean);

    for (const [index, part] of parts.slice(0, -1).entries()) {
      const ancestor = `/${parts.slice(0, index + 1).join('/')}/`;
      const section = named.get(part);

      if (titles.has(ancestor)) {
        trail.push({ title: titles.get(ancestor), url: ancestor });
      } else if (section?.name && section?.url) {
        trail.push({ title: section.name, url: section.url });
      }
    }

    return trail;
  });

  // Configure Eleventy.
  // Order matters, leave this at top of configuration file.
  eleventyConfig.setLayoutsDirectory('_layouts'); // relative to input dir
  eleventyConfig.setUseGitIgnore(false);
  // Images and scripts go straight from source into the site. Eleventy tracks
  // what it copies, so `--serve` reloads on a change without a watcher of our
  // own, and nothing is written back into a directory it is watching.
  eleventyConfig.addPassthroughCopy({
    [`${PATHS.assetsDir}${PATHS.imageFolder}`]: `${PATHS.eleventyAssetsDir}${PATHS.imageFolder}`,
    [`${PATHS.assetsDir}${PATHS.scriptFolder}`]: `${PATHS.eleventyAssetsDir}${PATHS.scriptFolder}`,
    [`${PATHS.assetsDir}fonts`]: `${PATHS.eleventyAssetsDir}fonts`,
    // Crawlers look for it at the root and nowhere else.
    [`${PATHS.assetsDir}robots.txt`]: 'robots.txt',
  });

  // Ignoring these directories outright would also take them out of the
  // watch, so an edited image would not show until the next restart. Only the
  // license notice among the icons needs keeping out, and only from being
  // rendered as a page -- passthrough still publishes it beside the icons it
  // covers.
  eleventyConfig.ignores.add(`${PATHS.assetsDir}**/*.md`);
  eleventyConfig.ignores.add('collections/_docs/README.md');
  // SDK release artifacts are transformed into the generated collection by a
  // build task. Rendering their raw Markdown directly would publish every
  // source path twice and leave TypeDoc's `.md` links intact.
  eleventyConfig.ignores.add('vendor/sdk-api/**');
  // The same import writes the search index and a Markdown copy of each page,
  // which are for publishing as they are and not for rendering.
  eleventyConfig.ignores.add('collections/_sdk-api/files/**');
  eleventyConfig.addPassthroughCopy({
    'collections/_sdk-api/files': 'docs/sdk',
  });

  // The stylesheet is compiled by Eleventy as a template of its own, which is
  // what puts it in the dependency graph: editing a partial recompiles
  // `main.scss` and the browser is told to swap the stylesheet. Compiling it
  // outside Eleventy leaves it invisible to that graph, so no reload is sent.
  eleventyConfig.addTemplateFormats('scss');
  eleventyConfig.addExtension('scss', {
    outputFileExtension: 'css',
    useLayouts: false,
    compile(inputContent, inputPath) {
      const parsed = pathParse(inputPath);

      // Sass partials are compiled through whatever imports them, and
      // returning undefined is how Eleventy is told to skip a file.
      if (parsed.name.startsWith('_')) return undefined;

      const result = compileString(inputContent, {
        // Bootstrap is reached through node_modules rather than by a path
        // relative to the stylesheet, which is what makes Sass treat it as a
        // dependency, and quietDeps then keeps the deprecations inside it out
        // of the build output. Those in our own stylesheets still show, but
        // only because the url lets our partials resolve beside the
        // stylesheet; without it they too would come through a load path and
        // count as dependencies.
        url: pathToFileURL(inputPath),
        loadPaths: [
          parsed.dir || '.',
          this.config.dir.includes,
          'node_modules',
        ],
        quietDeps: true,
        // Bootstrap 5 can only be loaded with @import, because its partials
        // share variables through the global scope, and the partials here
        // build on those variables, so they are imported the same way. Every
        // stylesheet that does so is told @import is going away; nothing can
        // move until Bootstrap ships Sass modules, so the notice is silenced
        // here rather than repeated on every build.
        silenceDeprecations: ['import'],
      });

      // Without this, editing a partial rebuilds nothing.
      this.addDependencies(inputPath, result.loadedUrls);

      return async () => {
        // Prefixing follows .browserslistrc, so it belongs in both builds;
        // minifying only earns its keep in the one that gets published.
        const plugins = [autoprefixer()];

        if (isProduction) plugins.push(cssnano());

        const processed = await postcss(plugins).process(result.css, {
          from: inputPath,
          to: `${PATHS.stylesFolder}/${parsed.name}.css`,
        });

        return processed.css;
      };
    },
    compileOptions: {
      // Without this the stylesheet would land beside its source, under
      // `_assets/`, rather than where the pages ask for it. Only the build
      // that minifies claims `.min`, so the name never overstates what is in
      // the file; head.liquid picks the matching one by `env`.
      permalink: (_contents, inputPath) => {
        const parsed = pathParse(inputPath);
        const suffix = isProduction ? '.min' : '';

        return () =>
          parsed.name.startsWith('_')
            ? false
            : `/${PATHS.eleventyAssetsDir}${PATHS.stylesFolder}/${parsed.name}${suffix}.css`;
      },
    },
  });

  // Shortening an id is safe in a file of its own, where it is the only
  // thing that can hold one. A page holds every mark at once, and the
  // shortest name free in each is the same name, so two marks that arrived
  // with different ids would leave with one between them and `url(#…)` in
  // the second would reach into the first.
  // `inlineStyles` folds a stylesheet into the attributes it applies to and
  // drops what is left, which for a mark answering to `prefers-color-scheme`
  // means keeping one theme and losing the other.
  const svgo = {
    multipass: true,
    plugins: [
      {
        name: 'preset-default',
        params: { overrides: { inlineStyles: false } },
      },
    ],
  };

  const inline = {
    multipass: true,
    plugins: [
      {
        name: 'preset-default',
        params: { overrides: { cleanupIds: false, inlineStyles: false } },
      },
    ],
  };

  /**
   * Optimizes one SVG. Every mark here is written in this repository, so a
   * failure is a broken file rather than bad input, and stopping the build
   * is the answer to both that and a dropped `viewBox`: these marks are
   * sized on one axis and take their ratio from the box, so losing it
   * leaves one drawing at no size on a page that still validates.
   * @param {string} svg The markup to optimize.
   * @param {object} [config] What to pass the optimizer.
   * @returns {string} The optimized markup.
   */
  const shrinkSvg = (svg, config = svgo) => {
    const optimized = optimizeSvg(svg, config).data;

    if (hasViewBox(svg) && !hasViewBox(optimized)) {
      throw new Error('SVG optimization dropped a viewBox');
    }

    return optimized;
  };

  // Only the build that publishes. A reader downloads this output; a
  // developer reads `_site` in a diff.
  if (isProduction) {
    // Two in five bytes of a page here are an inlined mark, and the HTML
    // minifier does not read inside one.
    eleventyConfig.addTransform('optimizeInlineSvg', function (content) {
      const output = this.page.outputPath;

      if (typeof output !== 'string' || !output.endsWith('.html')) {
        return content;
      }

      return replaceInlineSvg(content, (svg) => shrinkSvg(svg, inline));
    });

    // What a script says about its own license has to reach whoever receives
    // it. The vendored counter is ISC, which asks for the notice in every
    // copy, and a minifier drops comments unless told which ones are not
    // decoration.
    const License = /@license|@preserve|ISC license|GoatCounter:/;

    /**
     * Minifies a script, keeping whatever states its terms.
     * @param {string} code The script.
     * @param {boolean} [module] Whether it is an ES module.
     * @returns {Promise<string>} The minified script.
     */
    const shrinkJs = async (code, module = false) => {
      const { code: minified } = await minifyJs(code, {
        module,
        format: { comments: (_node, comment) => License.test(comment.value) },
      });

      return minified ?? code;
    };

    /** What is squeezed on the way out, and how. */
    const squeezers = {
      '.svg': async (file) => {
        await writeFile(file, shrinkSvg(await readFile(file, 'utf8')));
      },
      // `.min` in a name is a claim about what is inside it, so only the
      // build that minifies makes one, and head.liquid asks for whichever
      // matches. The stylesheet is named the same way.
      '.js': async (file) => {
        await writeFile(
          file.replace(/\.js$/, '.min.js'),
          await shrinkJs(await readFile(file, 'utf8'))
        );
        await unlink(file);
      },
      // A module is asked for by name from a script, which has no build to
      // tell it which name that is, so this one keeps its own.
      '.mjs': async (file) => {
        await writeFile(
          file,
          await shrinkJs(await readFile(file, 'utf8'), true)
        );
      },
    };

    // Assets are copied rather than rendered, so no transform reaches them.
    eleventyConfig.on('eleventy.after', async ({ dir }) => {
      const entries = await readdir(dir.output, {
        recursive: true,
        withFileTypes: true,
      });

      await Promise.all(
        entries.map(async (entry) => {
          const squeeze = squeezers[extname(entry.name)];

          // A name that already says `.min` was minified by whoever wrote it.
          if (!entry.isFile() || squeeze === undefined) return;
          if (/\.min\.m?js$/.test(entry.name)) return;

          await squeeze(join(entry.parentPath, entry.name));
        })
      );
    });

    eleventyConfig.addTransform('minifyHtml', async function (content) {
      // Sass partials output nothing, and their `outputPath` is `false`
      // rather than absent, which optional chaining does not catch.
      const output = this.page.outputPath;

      if (typeof output !== 'string' || !output.endsWith('.html')) {
        return content;
      }

      const page = await minifyHtml(content, {
        // `<pre>` and `<textarea>` are left alone by the minifier itself.
        collapseWhitespace: true,
        // SVG attributes are camelCase -- `viewBox`, `preserveAspectRatio` --
        // and lowercasing them stops the browser seeing them.
        caseSensitive: true,
        collapseBooleanAttributes: true,
        // biome-ignore lint/style/useNamingConvention: the minifier's name
        minifyCSS: true,
        // biome-ignore lint/style/useNamingConvention: the minifier's name
        minifyJS: true,
        removeComments: true,
        removeRedundantAttributes: true,
        sortAttributes: true,
        sortClassName: true,
        useShortDoctype: true,
      });

      // Cloudflare rewrites whatever looks like an email address, which
      // `package@1.0.0` does, and only a script puts it back. Most agents run
      // no scripts, so a code sample has to reach them as it was written.
      return page.replaceAll(/<pre\b.*?<\/pre>/gs, (sample) =>
        /\w@\w/.test(sample)
          ? `<!--email_off-->${sample}<!--/email_off-->`
          : sample
      );
    });
  }

  // The devcontainer forwards 3000.
  eleventyConfig.setServerOptions({ port: 3000 });
  eleventyConfig.addGlobalData('siteTitle', 'OpenINF');
  eleventyConfig.addGlobalData(
    'siteDescription',
    'Software that shows its work: open source tools that say what they check, and signed records of how they were made.'
  );
  eleventyConfig.addGlobalData('siteUrl', 'https://open.inf.is');
  // The branch an "Improve this page" link opens against. Fixed rather than
  // read from the checkout, which during a pull request build is the branch
  // under review; GitHub's editor also wants a branch it can commit to, and
  // takes no symbolic ref.
  eleventyConfig.addGlobalData('repoBranch', 'live');
  // An instant rather than a formatted year, so that whatever wants a build
  // date can format it its own way.
  eleventyConfig.addGlobalData('buildTime', () => new Date());

  // The host lets a browser keep a stylesheet or script for hours, so a page
  // has to ask for the ones it was built with, or it is drawn with older ones.
  eleventyConfig.addGlobalData('assetQuery', () =>
    isProduction
      ? `?v=${execFileSync('git', ['rev-parse', '--short=10', 'HEAD'], { encoding: 'utf8' }).trim()}`
      : ''
  );
  eleventyConfig.addGlobalData(
    'env',
    process.env.ELEVENTY_ENV || 'development'
  );

  // Drafts, see also _data/eleventyDataSchema.js.
  eleventyConfig.addPreprocessor('drafts', '*', (data /*, content*/) => {
    if (data.draft && process.env.ELEVENTY_ENV === 'production') {
      return false;
    }

    return null;
  });

  eleventyConfig.addCollection('posts', (collectionApi) => {
    return collectionApi
      .getFilteredByGlob([
        'collections/_posts/*.md',
        'collections/_drafts/*.md',
      ])
      .sort(
        (a, b) => b.date - a.date // sort by date - descending
      );
  });

  // The handbook is alphabetical, being reference. The community docs follow
  // their `order`, and a doc without one is not listed.
  eleventyConfig.addCollection('handbook', (collectionApi) => {
    return collectionApi
      .getFilteredByGlob('collections/_docs/handbook/**/*.md')
      .sort((a, b) => a.data.title.localeCompare(b.data.title));
  });

  // Checking data comes first, since most people come for that.
  eleventyConfig.addCollection('sdkGuides', (collectionApi) => {
    const order = [
      'checking-data',
      'checking-tool-input',
      'using-guards-with-other-libraries',
      'using-it-with-an-agent',
      'guards-that-hold-up',
      'where-it-runs',
      'size-and-speed',
      'replacing-lodash-isequal',
      'moving-from-lodash',
      'moving-from-es-toolkit',
      'moving-from-is',
    ];
    return collectionApi
      .getFilteredByGlob('collections/_docs/sdk/*.md')
      .sort((a, b) => order.indexOf(a.fileSlug) - order.indexOf(b.fileSlug));
  });

  eleventyConfig.addCollection('communityDocs', (collectionApi) => {
    return collectionApi
      .getFilteredByGlob('collections/_docs/*.md')
      .filter((doc) => typeof doc.data.order === 'number')
      .sort((a, b) => a.data.order - b.data.order);
  });

  eleventyConfig.addPlugin(EleventyI18nPlugin, {
    // Any valid BCP 47-compatible language tag is supported.
    defaultLanguage: 'en', // required

    // When to throw errors for missing localized content files.
    errorMode: 'strict', // throw an error if content is missing at /en/slug
  });
}
