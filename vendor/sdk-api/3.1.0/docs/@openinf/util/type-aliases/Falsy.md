[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util](../README.md) / Falsy

# Type Alias: Falsy

```ts
type Falsy = false | 0 | 0 | 0n | '' | null | undefined | NaN;
```

Defined in: [packages/util/src/guards/is-falsy.ts:15](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util/src/guards/is-falsy.ts#L15)

A value that is Falsy.

The type cannot name every one. An object whose `[[IsHTMLDDA]]` internal
slot is present, which in a browser is `document.all`, is falsy too, and no
type describes it.

## Since

3.0.0
