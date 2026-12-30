[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / PlainObject

# Type Alias: PlainObject

```ts
type PlainObject = Tagged<Record<string, unknown>, '__PlainObject__'>;
```

Defined in: [packages/util-object/src/guards/is-plain-object.ts:14](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/guards/is-plain-object.ts#L14)

An object [isPlainObject](../functions/isPlainObject.md) accepted. The values of its properties are
not checked, so each one is `unknown`.

## Since

3.0.0
