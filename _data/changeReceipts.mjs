/**
 * @file The change receipt pages, from what the fetching task left.
 * @author The OpenINF Authors & Friends
 * @license MIT OR Apache-2.0 OR BlueOak-1.0.0
 * @module {type ES6Module} _data/changeReceipts
 *
 * `nps compile.importChangeReceipts` fetches and checks the receipts. A
 * build that skipped it, such as `nps start`, still gets the pages, saying
 * that nothing was fetched.
 */

import { readFile } from 'node:fs/promises';
import {
  DATA_FILE,
  emptyReceiptData,
  receiptPages,
} from '@openinf/portal/build/receipt-pages';

/**
 * What the fetching task left, or the empty set when it did not run.
 * @returns {Promise<import('@openinf/portal/build/receipt-pages').ReceiptData>}
 *   The receipts.
 */
const readReceipts = async () => {
  try {
    return JSON.parse(await readFile(DATA_FILE, 'utf8'));
  } catch (error) {
    if (error?.code !== 'ENOENT') throw error;
    return emptyReceiptData();
  }
};

export default async function () {
  return receiptPages(await readReceipts());
}
