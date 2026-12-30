/**
 * @file The site's outline for agents, in plain text.
 * @author The OpenINF Authors & Friends
 * @license MIT OR Apache-2.0 OR BlueOak-1.0.0
 * @module {type ES6Module} collections/_pages/llms
 * @see {@link https://llmstxt.org/}
 */

export const data = {
  permalink: '/llms.txt',
  layout: null,
  eleventyExcludeFromCollections: true,
  eleventyImport: { collections: ['sdkGuides'] },
};

/**
 * Where a package is described.
 * @param {string} name The package, without its scope.
 * @param {string | undefined} reference The newest release's reference, if any.
 * @returns {string} Its page in the reference, or else its source.
 */
const addressOf = (name, reference) =>
  reference
    ? `${reference}packages/${name}/index.md`
    : `https://github.com/OpenINF/sdk/tree/main/packages/${name}`;

/**
 * Writes the outline.
 * @param {object} data What every template is given.
 * @returns {string} The outline, as Markdown.
 */
export const render = ({ collections, sdkApi, sdkPackages, siteUrl }) => {
  const released = sdkApi.versions.find(
    ({ version }) => !version.includes('-')
  );
  const reference = released && `${siteUrl}${released.root}`;

  return [
    '# OpenINF',
    '',
    '> The OpenINF SDK is a set of small TypeScript packages for type guards, argument validation, structured errors, and object, array, and text helpers. None of them brings in third-party code.',
    '',
    'Each package installs from npm under the name given here. All of them share one version.',
    '',
    ...(reference
      ? [
          '## API reference',
          '',
          `- [Every symbol in ${released.version}](${reference}llms.txt): One Markdown page for each function, class, and type`,
          '',
        ]
      : []),
    '## Packages',
    '',
    ...sdkPackages.map(
      ({ name, what }) =>
        `- [@openinf/${name}](${addressOf(name, reference)}): ${what}`
    ),
    '',
    '## Guides',
    '',
    ...collections.sdkGuides.map(
      (guide) =>
        `- [${guide.data.title}](${siteUrl}${guide.url}): ${guide.data.key_point}`
    ),
    '',
    '## Change receipts',
    '',
    `- [Change receipts](${siteUrl}/receipts/): Signed records of how each commit landed, checked against Sigstore and Rekor.`,
    `- [Change Receipt format (v0.2)](${siteUrl}/receipts/change/v0.2/): The in-toto predicate schema and verification commands.`,
    '',
  ].join('\n');
};
