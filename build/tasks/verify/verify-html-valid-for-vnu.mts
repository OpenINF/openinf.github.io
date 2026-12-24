/**
 * @file Verify built HTML files, and the stylesheet they share, are valid
 *   according to W3C.
 * @author The OpenINF Authors & Friends
 * @license MIT OR Apache-2.0 OR BlueOak-1.0.0
 * @module {type ES6Module} build/tasks/verify/verify-html-valid-for-vnu
 */

import { exec, glob, quote } from '@openinf/portal/build/utils';
import vnu from 'vnu-jar';

const builtPages = await glob(['_site/**/*.html', '!node_modules/']);

// vnu responds to being given no files by printing its entire usage page and
// exiting non-zero, which buries the actual problem: this task checks the
// built site, and there is nothing built to check.
if (builtPages.length === 0) {
  console.error('No HTML under _site/ to check. Run `nps build` first.');
  process.exit(1);
}

let exitCode = 0;
const scripts = [
  `java -jar ${quote(vnu)} ${quote(builtPages)}`,
  // The footer says so with a badge, on every page this is the only one for.
  `java -jar ${quote(vnu)} --css ${quote(['_site/assets/styles/main.min.css'])}`,
];

for (const element of scripts) {
  exitCode = await exec(element);

  if (exitCode !== 0) process.exitCode = exitCode;
}
