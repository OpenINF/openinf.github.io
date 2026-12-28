[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util](../README.md) / Falsy

# Type Alias: Falsy

```ts
type Falsy = false | 0 | 0 | 0n | '' | null | undefined | NaN;
```

Defined in: [packages/util/src/guards/is-falsy.ts:16](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util/src/guards/is-falsy.ts#L16)

A value that is Falsy.

The type cannot name every one. An object whose `[[IsHTMLDDA]]` internal
slot is present, which in a browser is `document.all`, is falsy too, and no
type describes it.

## Since

3.0.0
