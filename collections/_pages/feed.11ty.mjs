/**
 * @file The news as an Atom feed, for readers that follow one.
 * @author The OpenINF Authors & Friends
 * @license MIT OR Apache-2.0 OR BlueOak-1.0.0
 * @module {type ES6Module} collections/_pages/feed
 */

import { escapeHtml } from '@openinf/portal/build/receipt-pages';

export const data = {
  permalink: '/feed.xml',
  layout: null,
  eleventyExcludeFromCollections: true,
  eleventyImport: { collections: ['posts'] },
};

/**
 * When a post last said something new.
 * @param {object} post The post, as Eleventy holds it.
 * @returns {Date} The day it was updated, or the day it went up.
 */
const lastChanged = (post) => post.data.updated ?? post.date;

/**
 * One post, whole, so that it can be read where the feed is.
 * @param {object} post The post, as Eleventy holds it.
 * @param {object} site What every template is given.
 * @returns {string} Its entry.
 */
const entry = (post, { siteUrl, authors }) => {
  const url = escapeHtml(`${siteUrl}${post.url}`);

  return `  <entry>
    <title>${escapeHtml(post.data.title)}</title>
    <link href="${url}"/>
    <id>${url}</id>
    <published>${post.date.toISOString()}</published>
    <updated>${lastChanged(post).toISOString()}</updated>
    <author><name>${escapeHtml(authors[post.data.author].name)}</name></author>
    <summary>${escapeHtml(post.data.excerpt ?? '')}</summary>
    <content type="html" xml:base="${url}">${escapeHtml(post.templateContent)}</content>
  </entry>`;
};

/**
 * Writes the feed, newest post first.
 * @param {object} data What every template is given.
 * @returns {string} The XML.
 */
export const render = ({ collections, siteTitle, siteUrl, authors }) => {
  const { posts } = collections;
  const newest = new Date(Math.max(0, ...posts.map(lastChanged)));

  return `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="en">
  <title>${escapeHtml(siteTitle)} news</title>
  <link href="${siteUrl}/feed.xml" rel="self" type="application/atom+xml"/>
  <link href="${siteUrl}/news/"/>
  <id>${siteUrl}/news/</id>
  <updated>${newest.toISOString()}</updated>
${posts.map((post) => entry(post, { siteUrl, authors })).join('\n')}
</feed>
`;
};
