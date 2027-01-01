/**
 * @file Imports a versioned TypeDoc Markdown artifact into the portal.
 * @author The OpenINF Authors & Friends
 * @license MIT OR Apache-2.0 OR BlueOak-1.0.0
 * @module {type ES6Module} build/tasks/compile/import-sdk-api-docs
 */

import { existsSync } from 'node:fs';
import {
  mkdir,
  readdir,
  readFile,
  rm,
  stat,
  writeFile,
} from 'node:fs/promises';
import { dirname as pathDirname, join as pathJoin, relative } from 'node:path';
import {
  artifactFile,
  compareVersions,
  isApiMarkdown,
  normalizeHeadingHierarchy,
  packageOf,
  portalPath,
  portalTitle,
  portalUrl,
  rewriteTypeDocLinks,
  stripTypeDocChrome,
} from '@openinf/portal/build/sdk-docs';
import {
  aroundCode,
  callSignatures,
  describeLists,
  importedNames,
  kindOf,
  liftFacts,
  liftStability,
  linkedTypes,
  listEntry,
  membersOf,
  nameIn,
  numberOverloads,
  plainText,
  type Stability,
  type SymbolCard,
  summaryOf,
} from '@openinf/portal/build/sdk-reference';
import { glob } from '@openinf/portal/build/utils';
import { z } from 'zod';

const artifactDir = 'vendor/sdk-api';
const collectionDir = 'collections/_sdk-api';
const dataPath = '_data/sdkApi.json';
// What a version publishes beside its pages: the search index, and each page
// as Markdown. Eleventy copies these as they are. They sit inside the generated
// collection so that everything told to pass that over passes these over too.
const filesDir = pathJoin(collectionDir, 'files');
const siteUrl = 'https://open.inf.is';

const Artifact = z.object({
  schemaVersion: z.literal(1),
  version: z.string().regex(/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/),
  commit: z.string().regex(/^[0-9a-f]{7,64}$/),
  generatedAt: z.string().datetime(),
  docsPath: z.string().min(1),
  navigationPath: z.string().min(1),
});

type NavigationNode = {
  title: string;
  kind?: number;
  path?: string;
  isDeprecated?: boolean;
  children?: NavigationNode[];
  url?: string;
  label?: string;
};

// Drop fields the artifact does not own, especially precomputed public URLs.
const Navigation: z.ZodType<NavigationNode[]> = z.array(
  z.object({
    title: z.string(),
    kind: z.number().optional(),
    path: z.string().optional(),
    isDeprecated: z.boolean().optional(),
    children: z.lazy(() => Navigation).optional(),
  })
);

const sourcePath = (docsPath: string, file: string) =>
  relative(docsPath, file).replaceAll('\\', '/');

const readArtifact = async (directory: string) => {
  const root = await artifactFile(artifactDir, directory);
  const manifestPath = await artifactFile(root, 'manifest.json');
  const parsed = Artifact.safeParse(
    JSON.parse(await readFile(manifestPath, 'utf8'))
  );

  if (!parsed.success)
    throw new Error(`Invalid ${manifestPath}: ${parsed.error}`);
  if (parsed.data.version !== directory) {
    throw new Error(`${manifestPath} version does not match its directory`);
  }

  return { ...parsed.data, directory: root };
};

/** The layouts name data the way Liquid does, `api_kind` for `apiKind`. */
const snakeCase = (key: string) =>
  key.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);

const withFrontmatter = (data: Record<string, unknown>, content: string) =>
  [
    '---',
    'layout: sdk-api.liquid',
    'templateEngineOverride: md',
    'editable: false',
    // JSON is YAML, which spares every value here a question of quoting.
    ...Object.entries(data)
      .filter(([, value]) => value !== undefined && value !== '')
      .map(([key, value]) => `${snakeCase(key)}: ${JSON.stringify(value)}`),
    '---',
    '',
    content.trim(),
    '',
  ].join('\n');

const addUrls = (
  nodes: NavigationNode[],
  urls: Map<string, string>,
  where: string
): NavigationNode[] =>
  nodes.map((node) => {
    // A path naming no imported page would leave `url` undefined, and
    // `JSON.stringify` drops such a key, so the build would publish a
    // navigation entry that goes nowhere.
    if (node.path !== undefined && !urls.has(node.path)) {
      throw new Error(
        `${where} names a page that is not imported: ${node.path}`
      );
    }

    return {
      ...node,
      ...(node.path === undefined ? {} : { url: urls.get(node.path) }),
      ...(node.path === undefined || kindOf(node.path) === ''
        ? {}
        : { label: kindOf(node.path) }),
      ...(node.children === undefined
        ? {}
        : { children: addUrls(node.children, urls, where) }),
    };
  });

await rm(collectionDir, { recursive: true, force: true });
await rm(dataPath, { force: true });

if (!existsSync(artifactDir)) {
  console.info('No SDK API artifacts to import.');
  process.exit();
}

const entries = await readdir(artifactDir, { withFileTypes: true });
const artifactDirectories = entries
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort(compareVersions);

if (artifactDirectories.length === 0) {
  console.info('No SDK API artifacts to import.');
  process.exit();
}

/** The pages navigation leads to, in the order a reader comes to them. */
const inOrder = (nodes: NavigationNode[]): NavigationNode[] =>
  nodes.flatMap((node) => [
    ...(node.url === undefined ? [] : [node]),
    ...inOrder(node.children ?? []),
  ]);

/**
 * Puts the packages first among the sections of the front page, as they are
 * what it is there for, or last on one that has no sections.
 */
const withPackages = (content: string, packages: SymbolCard[]) => {
  const list = packages.map(({ name, source }) => `- [${name}](${source})`);
  const section = `## Packages\n\n${list.join('\n')}\n\n`;
  let isPlaced = false;
  const placed = aroundCode(content, (prose) => {
    if (isPlaced) return prose;
    return prose.replace(/^(?=## )/m, () => {
      isPlaced = true;
      return section;
    });
  });

  return isPlaced ? placed : `${content.trimEnd()}\n\n${section}`;
};

/** Reads one release: its pages, and where each of them will be published. */
const readRelease = async (directory: string) => {
  const artifact = await readArtifact(directory);
  const docsPath = await artifactFile(artifact.directory, artifact.docsPath);
  const navigationPath = await artifactFile(
    artifact.directory,
    artifact.navigationPath
  );

  if (!(await stat(docsPath)).isDirectory()) {
    throw new Error(`${docsPath} must be a directory`);
  }

  const files = (await glob(`${docsPath}/**/*.md`))
    .map((file) => sourcePath(docsPath, file))
    .filter((source) => isApiMarkdown(source));
  if (files.length === 0) {
    throw new Error(`${docsPath} contains no importable API Markdown`);
  }
  if (!files.includes('README.md')) {
    throw new Error(`${docsPath} is missing its API root README.md`);
  }

  const urls = new Map(
    files.map((source) => [source, portalUrl(artifact.version, source)])
  );
  const pages = [];
  for (const source of files) {
    const resolved = await artifactFile(docsPath, source);
    const { title, content } = stripTypeDocChrome(
      await readFile(resolved, 'utf8')
    );
    pages.push({
      source,
      content,
      heading: portalTitle(source, title),
      url: portalUrl(artifact.version, source),
    });
  }

  const navigation = addUrls(
    Navigation.parse(JSON.parse(await readFile(navigationPath, 'utf8'))),
    urls,
    artifact.navigationPath
  );

  return { ...artifact, urls, pages, navigation };
};

/** A summary that says so first if its symbol is not one to rely on. */
const warned = (stability: Stability, summary: string) =>
  stability === '' ? summary : `${stability}. ${summary}`.trim();

const releases: Awaited<ReturnType<typeof readRelease>>[] = [];
for (const directory of artifactDirectories) {
  releases.push(await readRelease(directory));
}

// The one to send a reader to. A prerelease is that only while there is no
// release to prefer to it.
const latest =
  releases.find(({ version }) => !version.includes('-')) ?? releases[0];

const imported = [];

for (const release of releases) {
  const { version, urls, pages, navigation } = release;
  const root = portalUrl(version, 'README.md');

  const cards = new Map<string, SymbolCard>(
    pages
      .filter(({ source }) => packageOf(source) !== '')
      .map(({ source, heading, content, url }) => [
        source,
        {
          name: nameIn(heading),
          kind: kindOf(source),
          package: packageOf(source),
          source,
          url,
          summary: warned(liftStability(content).stability, summaryOf(content)),
        },
      ])
  );
  const exports = new Map(
    [...cards.values()].map((card) => [
      `${card.package} ${card.name.replace(/\(\)$/, '')}`,
      card.url,
    ])
  );
  const order = inOrder(navigation);
  const listed = order.flatMap(({ path = '' }) => cards.get(path) ?? []);
  const packages = listed.filter(({ kind }) => kind === '');
  const symbols = listed.filter(({ kind }) => kind !== '');

  /** The same page in every release, or that release's front page. */
  const editions = (source: string) =>
    releases.map((other) => ({
      version: other.version,
      url: other.urls.get(source) ?? portalUrl(other.version, 'README.md'),
      moved: !other.urls.has(source),
    }));

  const write = async (path: string, content: string) => {
    await mkdir(pathDirname(path), { recursive: true });
    await writeFile(path, content);
  };
  const published = (path: string) => pathJoin(filesDir, version, 'api', path);
  // A Markdown page links to the Markdown of the others.
  const markdownUrls = new Map(
    [...urls].map(([source, url]) => [source, `${siteUrl}${url}index.md`])
  );

  for (const { source, content, heading, url } of pages) {
    const card = cards.get(source);
    const settled = liftStability(content);
    const facts = liftFacts(settled.content);
    const at = order.findIndex((node) => node.url === url);
    const beside = (node?: NavigationNode) =>
      at === -1 || node === undefined
        ? undefined
        : { title: node.title, url: node.url };
    const name = nameIn(heading);
    const notice =
      settled.notice === ''
        ? ''
        : `<div class="sdk-notice">\n\n${settled.notice}\n\n</div>\n\n`;
    const body =
      source === 'README.md' && packages.length > 0
        ? withPackages(facts.content, packages)
        : `${notice}${facts.content}`;

    await write(
      pathJoin(collectionDir, version, portalPath(source)),
      withFrontmatter(
        {
          title: name,
          pageTitle: [
            name,
            ...(card === undefined || card.kind === '' ? [] : [card.package]),
            `SDK ${version}`,
          ].join(' · '),
          description:
            source === 'README.md'
              ? `API reference for OpenINF SDK ${version}, covering all ${packages.length || 13} TypeScript packages.`
              : plainText(card?.summary ?? ''),
          permalink: url,
          apiVersion: version,
          apiPackage: packageOf(source),
          apiSource: source,
          apiKind: card?.kind,
          apiSince: facts.since,
          apiDefinedIn: card?.kind ? facts.source : undefined,
          apiEditions: editions(source),
          apiLatest:
            latest === undefined || latest.version === version
              ? undefined
              : editions(source).find(
                  (edition) => edition.version === latest.version
                ),
          apiPrevious: beside(order[at - 1]),
          apiNext: beside(order[at + 1]),
          apiTypes: Object.fromEntries(linkedTypes(content, source, urls)),
          apiImports: Object.fromEntries(
            [...importedNames(content, exports)].filter(
              ([, target]) => target !== url
            )
          ),
        },
        normalizeHeadingHierarchy(
          rewriteTypeDocLinks(
            describeLists(numberOverloads(body), source, cards),
            source,
            urls
          )
        )
      )
    );
    await write(
      published(
        `${portalPath(source).replace(/(?:(?<=^|\/)index)?\.md$/, '')}/index.md`
      ),
      `${rewriteTypeDocLinks(`# ${heading}\n\n${content}`, source, markdownUrls).trim()}\n`
    );
  }

  // Every name in one list, for whoever knows what they are after, and for a
  // reader without the script the search needs.
  if (symbols.length > 0) {
    const byName = symbols.toSorted(
      (a, b) =>
        a.name.localeCompare(b.name, 'en', { sensitivity: 'base' }) ||
        a.package.localeCompare(b.package, 'en')
    );
    const letters = Map.groupBy(byName, ({ name }) =>
      (name[0] ?? '').toUpperCase()
    );
    const url = `${root}all/`;

    await write(
      pathJoin(collectionDir, version, 'all/index.md'),
      withFrontmatter(
        {
          title: 'All symbols',
          pageTitle: `All symbols · SDK ${version}`,
          description: `Every symbol the OpenINF SDK ${version} exports, from A to Z.`,
          permalink: url,
          apiVersion: version,
          apiListing: true,
          apiEditions: releases.map((other) => {
            const front = portalUrl(other.version, 'README.md');
            const hasList = inOrder(other.navigation).some(
              ({ path = '' }) => kindOf(path) !== ''
            );
            return {
              version: other.version,
              url: hasList ? `${front}all/` : front,
              moved: !hasList,
            };
          }),
        },
        [...letters]
          .map(
            ([letter, group]) =>
              `## ${letter}\n\n${group
                .map((entry) =>
                  listEntry(
                    entry,
                    `[${entry.name}](${entry.url})`,
                    ` <small>${entry.package}</small>`
                  )
                )
                .join('\n')}`
          )
          .join('\n\n')
      )
    );
  }

  const bodies = new Map(pages.map(({ source, content }) => [source, content]));
  await write(
    published('search.json'),
    JSON.stringify(
      order.flatMap(({ path = '', isDeprecated }) => {
        const card = cards.get(path);
        const body = bodies.get(path) ?? '';
        if (card === undefined) return [];

        const entry = {
          name: card.name,
          kind: card.kind || 'Package',
          package: card.package,
          url: card.url,
          ...(isDeprecated ? { deprecated: true } : {}),
          summary: plainText(card.summary),
        };

        return [
          card.kind === 'Function'
            ? { ...entry, calls: callSignatures(body) }
            : entry,
          ...(card.kind === 'Class' || card.kind === 'Interface'
            ? membersOf(body).map((member) => ({
                name: `${card.name}.${member.name}`,
                kind: member.name.endsWith(')') ? 'Method' : 'Property',
                package: card.package,
                url: `${card.url}#${member.anchor}`,
                summary: member.summary,
                ...(member.calls.length > 0 ? { calls: member.calls } : {}),
              }))
            : []),
        ];
      })
    )
  );
  // The outline an agent reads first. See https://llmstxt.org/.
  await write(
    published('llms.txt'),
    [
      `# OpenINF SDK ${version}`,
      '',
      '> The API reference of every OpenINF package, one Markdown page per symbol.',
      ...packages.flatMap((entry) => [
        '',
        `## ${entry.name}`,
        '',
        ...[
          entry,
          ...symbols.filter((one) => one.package === entry.package),
        ].map(
          ({ name, source, summary }) =>
            `- [${name}](${markdownUrls.get(source)}): ${plainText(summary)}`
        ),
      ]),
      '',
    ].join('\n')
  );

  imported.push({
    version,
    commit: release.commit,
    generatedAt: release.generatedAt,
    root,
    symbols: symbols.length,
    navigation,
  });
}

await writeFile(
  dataPath,
  `${JSON.stringify({ versions: imported }, null, 2)}\n`
);
console.info(
  `Imported SDK API documentation for ${imported.length} version(s).`
);
