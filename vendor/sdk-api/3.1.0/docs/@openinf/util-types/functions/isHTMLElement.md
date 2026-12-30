[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / isHTMLElement

# Function: isHTMLElement()

```ts
function isHTMLElement(value: unknown): value is object;
```

Defined in: [packages/util-types/src/guards/is-html-element.ts:27](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-types/src/guards/is-html-element.ts#L27)

Detects whether `value` is an
[`HTMLElement`](https://mdn.io/API/HTMLElement), in this document or that of a
frame.

What only the browser can give an object is looked for, so a look-alike is
refused. Where the host has no `HTMLElement`, as in Node.js, nothing passes.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is object`

`true` if `value` is an HTMLElement object; else, `false`.

## Since

3.0.0

## Example

```ts
import { isHTMLElement } from '@openinf/util-types';

isHTMLElement({ nodeType: 1 }); // ↪ false
```
