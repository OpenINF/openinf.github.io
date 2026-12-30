[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util](../README.md) / isBrowser

# Variable: isBrowser

```ts
const isBrowser: boolean;
```

Defined in: [packages/util/src/helpers/is-browser.ts:19](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util/src/helpers/is-browser.ts#L19)

Whether this runs in the page of a web browser, determined once at import
time. A worker has no page, so it is `false` there, and `true` under a
simulated one such as jsdom.

## Since

3.0.0

## Example

```ts
import { isBrowser } from '@openinf/util';

if (isBrowser) {
  console.log('There is a page to work on.');
}
```
