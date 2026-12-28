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

Defined in: [packages/util-string/src/guards/is-string-not-containing.ts:14](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-string/src/guards/is-string-not-containing.ts#L14)

A string that does not contain `S`.

## Type Parameters

| Type Parameter | Description |
| ------ | ------ |
| <a id="type-parameter-s"></a> <code class="sdk-type">S extends string</code> | The substring. |

## Since

3.0.0
