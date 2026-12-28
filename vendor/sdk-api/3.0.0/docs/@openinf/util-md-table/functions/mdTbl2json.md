[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-md-table](../README.md) / mdTbl2json

# Function: mdTbl2json()

```ts
function mdTbl2json(
  mdTbl: string,
  cellTransform?: CellTransform,
  attribCellTransform?: CellTransform,
): Record<string, string>[];
```

Defined in: [packages/util-md-table/src/index.ts:76](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-md-table/src/index.ts#L76)

Parses a Markdown table into an array of row objects keyed by header cell.

A pipe escaped as `\|` is part of the cell's content, where it reads as a
plain `|`. Any other Markdown in a cell is left as written.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `mdTbl` | `string` | A markdown table as a string. |
| `cellTransform?` | [`CellTransform`](../type-aliases/CellTransform.md) | A function run on the contents of each cell. |
| `attribCellTransform?` | [`CellTransform`](../type-aliases/CellTransform.md) | A transform only for attribute (header) cells. |

## Returns

<code class="sdk-type">Record\<string, string\>[]</code>

An array of objects, one per data row.

## Since

1.0.0

## Example

```ts
import { mdTbl2json } from '@openinf/util-md-table';

const rows = mdTbl2json(`
| Name | Role |
| ---- | ---- |
| Ada  | lead |
| Alan | dev  |
`);

rows.length; // ↪ 2
rows[0]?.['Name']; // ↪ 'Ada'
mdTbl2json('| A |\n| - |\n| x |', (cell) => cell.toUpperCase())[0]?.['A']; // ↪ 'X'
```
