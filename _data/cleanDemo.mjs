/**
 * @file What the 3.2 release post's panel shows before anyone types.
 * @author The OpenINF Authors & Friends
 * @license MIT OR Apache-2.0 OR BlueOak-1.0.0
 * @module {type ES6Module} _data/cleanDemo
 */

import { answer, start } from '../_assets/js/clean-demo.mjs';

const { rows, value } = answer(start);

export default {
  rows: rows.map((row) => ({ ...row, typed: start[row.name] })),
  value,
};
