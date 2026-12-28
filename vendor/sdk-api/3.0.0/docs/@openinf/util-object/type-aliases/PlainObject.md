[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / PlainObject

# Type Alias: PlainObject

```ts
type PlainObject = Tagged<Record<string, unknown>, '__PlainObject__'>;
```

Defined in: [packages/util-object/src/guards/is-plain-object.ts:14](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-object/src/guards/is-plain-object.ts#L14)

An object [isPlainObject](../functions/isPlainObject.md) accepted. The values of its properties are
not checked, so each one is `unknown`.

## Since

3.0.0
