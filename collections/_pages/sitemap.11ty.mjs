/**
 * @file Every page a search engine should know about.
 * @author The OpenINF Authors & Friends
 * @license MIT OR Apache-2.0 OR BlueOak-1.0.0
 * @module {type ES6Module} collections/_pages/sitemap
 */

import { escapeHtml } from '@openinf/portal/build/receipt-pages';

export const data = {
  permalink: '/sitemap.xml',
  layout: null,
  eleventyExcludeFromCollections: true,
};

/**
 * Returns the ISO last-modified timestamp for a page, if one is known.
 * @param {object} item The Eleventy collection item.
 * @returns {string | null} An ISO 8601 timestamp, or null.
 */
const lastModifiedOf = (item) => {
  const raw =
    item.data?.updated ??
    (item.data?.category ? item.date : null) ??
    item.data?.receipt?.commit?.committedAt ??
    null;

  if (!raw) return null;
  const parsed = raw instanceof Date ? raw : new Date(raw);

  return Number.isNaN(parsed.getTime()) ? null : parsed.toISOString();
};

/**
 * Lists every page. A page's address ends in a slash. What does not is a file,
 * such as the stylesheet, the page for a missing address, or a receipt's
 * bundle, and a page that isn't published has `false` for one.
 * @param {object} data What every template is given.
 * @returns {string} The XML.
 */
export const render = ({ collections, siteUrl }) => {
  const urls = collections.all
    .filter(
      ({ url, data: page }) =>
        String(url).endsWith('/') &&
        page.status !== 'unpublished' &&
        page.noindex !== true &&
        !page.api_latest
    )
    .map((item) => {
      const loc = `<loc>${escapeHtml(`${siteUrl}${item.url}`)}</loc>`;
      const lastmod = lastModifiedOf(item);

      return lastmod
        ? `  <url>${loc}<lastmod>${escapeHtml(lastmod)}</lastmod></url>`
        : `  <url>${loc}</url>`;
    })
    .sort();

  return `<?xml version="1.0" encoding="utf-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`;
};
