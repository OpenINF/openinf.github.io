[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-string](../README.md) / StringNotContaining

# Type Alias: StringNotContaining\<S *extends* `string`\>

```ts
type StringNotContaining<S extends string> = string extends S
  ? Tagged<string, '__StringNotContaining__'>
  : S extends string
    ? Tagged<string, `__StringNotContaining:${S}__`>
    : never;
```

Defined in: [packages/util-string/src/guards/is-string-not-containing.ts:17](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-string/src/guards/is-string-not-containing.ts#L17)

A string that does not contain `S`.

## Type Parameters

| Type Parameter | Description |
| ------ | ------ |
| <a id="type-parameter-s"></a> <code class="sdk-type">S extends string</code> | The substring. |

## Since

3.0.0
