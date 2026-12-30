[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-text](../README.md) / ellipsify

# Function: ellipsify()

```ts
function ellipsify(text: string): string;
```

Defined in: [packages/util-text/src/helpers/ellipsify.ts:22](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-text/src/helpers/ellipsify.ts#L22)

Returns the supplied string as ellipsified if Unicode is supported.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `text` | `string` | The string to ellipsify. |

## Returns

`string`

`text` followed by `…`, or by `...` where Unicode is not
supported.

## Since

1.0.0

## Example

```ts
import { ellipsify } from '@openinf/util-text';

console.log(ellipsify('Loading'));
// Loading…, or Loading... where Unicode is not supported
```
