[**OpenINF**](../../README.md)

***

[OpenINF](../../packages.md) / @openinf/util-md-table

# @openinf/util-md-table

Reads a Markdown table into an array of objects, one per row, keyed by the
table's column headings. An optional transform runs over every cell on the way.

## Installation

```bash
npm install @openinf/util-md-table
```

## Usage

```ts
import { mdTbl2json } from '@openinf/util-md-table';

const table = [
  '| Col1  | Col2  | Col3  | Col4  |',
  '|:-----:|:-----:|:-----:|:-----:|',
  '| one   | two   | three | four  |',
  '| Fee   | Fie   | Foe   | Fum   |',
].join('\n');

console.log(mdTbl2json(table, (value) => value.toLowerCase()));
```

```console
[
  { col1: 'one', col2: 'two', col3: 'three', col4: 'four' },
  { col1: 'fee', col2: 'fie', col3: 'foe', col4: 'fum' }
]
```

## Requirements

TypeScript 6 or newer, which CI type-checks the published declarations with, and
a `module` and `moduleResolution` pair that reads an `exports` map:

- `node16` with `node16`
- `nodenext` with `nodenext`
- `commonjs`, `esnext`, or `preserve` with `bundler`

## Documentation

The API reference for `@openinf/util-md-table` and the other OpenINF packages is
on the [OpenINF portal](https://open.inf.is/docs/sdk/), one version per release.

## Text Processing

- [CellTransform](type-aliases/CellTransform.md)
- [mdTbl2json](functions/mdTbl2json.md)
