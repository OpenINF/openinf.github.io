[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-string](../README.md) / isURLString

# Function: isURLString()

```ts
function isURLString(value: unknown): value is URLString;
```

Defined in: [packages/util-string/src/guards/is-url-string.ts:35](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-string/src/guards/is-url-string.ts#L35)

Detects whether `value` is a string that is a complete
[URL](https://url.spec.whatwg.org/), one that `new URL` accepts without a
base. A path such as `/about` is not complete.

Any scheme passes, `javascript:` and `file:` among them, so check the
protocol before opening or fetching a URL that someone else supplied.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is URLString`

`true` if `value` is a URL string; else, `false`.

## Since

3.0.0

## Example

```ts
import { isURLString } from '@openinf/util-string';

isURLString('https://open.inf.is/docs'); // ↪ true

isURLString('/docs'); // ↪ false

isURLString('open.inf.is'); // ↪ false
```
