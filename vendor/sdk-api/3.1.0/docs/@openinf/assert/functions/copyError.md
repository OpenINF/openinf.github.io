[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/assert](../README.md) / copyError

# Function: copyError()

```ts
function copyError(source: Error): Error;
```

Defined in: [packages/assert/src/helpers/copy-error.ts:83](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/assert/src/helpers/copy-error.ts#L83)

Creates a copy of `source`, preserving its prototype and every own
property descriptor.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `source` | `Error` | The error to copy. |

## Returns

`Error`

The copy.

## Since

3.0.0

## Example

```ts
import { copyError } from '@openinf/assert';

const original = new RangeError('out of bounds');
const copy = copyError(original);

copy === original; // ↪ false
copy instanceof RangeError; // ↪ true
copy.message; // ↪ 'out of bounds'
copy.stack === original.stack; // ↪ true
```
