/**
 * @file Drawing the image a social network shows beside a link to a page.
 * @author The OpenINF Authors & Friends
 * @license MIT OR Apache-2.0 OR BlueOak-1.0.0
 * @module {type ES6Module} build/shared/social-card
 */

import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { PATHS } from '@openinf/portal/build/constants';
import { Resvg } from '@resvg/resvg-js';
import { Parser } from 'htmlparser2';

export interface SocialCard {
  title: string;
  /** A sentence or a date to set under the title. */
  line?: string;
}

const WIDTH = 1200;
const HEIGHT = 630;
const MARGIN = 68;

const INK = '#e7e7d6';
const INK_SOFT = '#c3c0b2';
const PAPER = '#1e1a17';

const TITLE_LARGEST = 136;
const TITLE_SMALLEST = 52;
/** Below this size a title may take a third line rather than shrink more. */
const TITLE_THREE_LINES = 116;
const TITLE_TRACKING = -0.045;

const LINE_SIZE = 32;
/** Stops short of the logo in the opposite corner. */
const LINE_WIDTH = 820;

const cardDir = join(PATHS.assetsDir, 'social-card');

// The renderer reads neither WOFF2 nor variable fonts, so these are Geist cut
// down to the two weights a card uses.
const font = {
  fontFiles: ['geist-regular.ttf', 'geist-semibold.ttf'].map((file) =>
    join(cardDir, file)
  ),
  loadSystemFonts: false,
  defaultFontFamily: 'Geist',
};

const logo = readFileSync(
  join(PATHS.assetsDir, PATHS.imageFolder, 'logogram-color.svg')
).toString('base64');

/**
 * Reads front matter as the page shows it, with its entities decoded and its
 * apostrophes curled.
 * @param {string} written The text as it was written.
 * @returns {string} The text on one line.
 */
const plainText = (written: string) => {
  let text = '';
  const parser = new Parser({
    ontext(part) {
      text += part;
    },
  });

  // An API title such as Guard<T> is text, and would be read as a tag.
  parser.write(written.replaceAll('<', '&lt;'));
  parser.end();

  return text.replace(/\s+/g, ' ').replaceAll("'", '’').trim();
};

const escapeXml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

interface TextStyle {
  size: number;
  weight: 400 | 600;
  tracking: number;
  fill: string;
}

const drawText = (text: string, x: number, y: number, style: TextStyle) =>
  `<text x="${x}" y="${y}" font-family="Geist" font-size="${style.size}" ` +
  `font-weight="${style.weight}" fill="${style.fill}" ` +
  `letter-spacing="${style.tracking * style.size}">${escapeXml(text)}</text>`;

const svg = (body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" ` +
  `height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}">${body}</svg>`;

const measure = (text: string, style: TextStyle) =>
  new Resvg(svg(drawText(text, 0, HEIGHT / 2, style)), { font }).getBBox()
    ?.width ?? 0;

/**
 * Breaks text into lines no wider than a limit.
 * @param {string} text The text to break.
 * @param {TextStyle} style What it is set in.
 * @param {number} limit The widest a line may be.
 * @returns {string[]} The lines, where only a single long word overruns.
 */
const wrap = (text: string, style: TextStyle, limit: number) => {
  const lines: string[] = [];

  for (const word of text.split(' ')) {
    const line = lines.at(-1);
    const longer = `${line} ${word}`;

    if (line !== undefined && measure(longer, style) <= limit) {
      lines[lines.length - 1] = longer;
    } else {
      lines.push(word);
    }
  }

  return lines;
};

/**
 * Sets a title as large as its length allows.
 * @param {string} title The title to set.
 * @returns {{ lines: string[], style: TextStyle }} The lines and their style.
 */
const setTitle = (title: string) => {
  for (let size = TITLE_LARGEST; ; size -= 4) {
    const style: TextStyle = {
      size,
      weight: 600,
      tracking: TITLE_TRACKING,
      fill: INK,
    };
    const limit = WIDTH - 2 * MARGIN;
    const lines = wrap(title, style, limit);
    const fits =
      lines.length <= (size < TITLE_THREE_LINES ? 3 : 2) &&
      lines.every((line) => measure(line, style) <= limit);

    if (fits || size <= TITLE_SMALLEST) return { lines, style };
  }
};

/**
 * Sets the line under the title, in two even lines where one is too short.
 * @param {string} text The text to set.
 * @param {TextStyle} style What it is set in.
 * @returns {string[]} The lines, or none where the text does not fit in two.
 */
const setLine = (text: string, style: TextStyle) => {
  if (text === '') return [];

  let lines = wrap(text, style, LINE_WIDTH);

  const fits =
    lines.length <= 2 &&
    lines.every((line) => measure(line, style) <= LINE_WIDTH);

  if (!fits) return [];

  // The narrowest measure that still takes two lines leaves no lone last word.
  // Text too wide for one line cannot take two of less than half its width.
  for (
    let limit = LINE_WIDTH - 20;
    lines.length === 2 && limit >= LINE_WIDTH / 2;
    limit -= 20
  ) {
    const narrower = wrap(text, style, limit);

    if (narrower.length > 2) break;

    lines = narrower;
  }

  return lines;
};

/**
 * Lays out a page's card.
 * @param {SocialCard} card What the card is for and says.
 * @returns {string} The card as an SVG document.
 */
export function layOutSocialCard({ title, line = '' }: SocialCard) {
  const heading = setTitle(plainText(title));
  const lineStyle: TextStyle = {
    size: LINE_SIZE,
    weight: 400,
    tracking: 0,
    fill: INK_SOFT,
  };
  const under = setLine(plainText(line), lineStyle);

  const leading = heading.style.size * 1.02;
  // Capitals are about 0.71 of the type size, so the first line's tops sit on
  // the margin.
  const firstBaseline = MARGIN + heading.style.size * 0.71;

  const words = [
    ...heading.lines.map((text, index) =>
      drawText(text, MARGIN, firstBaseline + index * leading, heading.style)
    ),
    ...under.map((text, index) =>
      drawText(text, MARGIN, 563 - (under.length - 1 - index) * 42, lineStyle)
    ),
    drawText('OpenINF', 1016, 563, {
      size: 30,
      weight: 600,
      tracking: -0.02,
      fill: INK,
    }),
  ].join('');

  return svg(`
    <rect width="${WIDTH}" height="${HEIGHT}" fill="${PAPER}"/>
    ${words}
    <image href="data:image/svg+xml;base64,${logo}" x="950" y="528"
      width="50" height="50"/>`);
}

/**
 * Names a card after what it shows. Social networks keep an image for as long
 * as its address stays the same, so a new title has to be a new address.
 * @param {string} layout The card as `layOutSocialCard` returned it.
 * @returns {string} The file name.
 */
export function socialCardName(layout: string) {
  return `${createHash('sha256').update(layout).digest('hex').slice(0, 16)}.png`;
}

/**
 * Turns a card into the image to publish.
 * @param {string} layout The card as `layOutSocialCard` returned it.
 * @returns {Buffer} The PNG file.
 */
export function renderSocialCard(layout: string) {
  return new Resvg(layout, { font }).render().asPng();
}
