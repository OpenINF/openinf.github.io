[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-string](../README.md) / StringContaining

# Type Alias: StringContaining\<S *extends* `string`\>

```ts
type StringContaining<S extends string> = string extends S
  ? Tagged<string, '__StringContaining__'>
  : `${string}${S}${string}`;
```

Defined in: [packages/util-string/src/guards/is-string-containing.ts:15](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-string/src/guards/is-string-containing.ts#L15)

A string that contains `S`. When `S` is only known to be a `string`, there is
no pattern to write, so the type is a brand instead.

## Type Parameters

| Type Parameter | Description |
| ------ | ------ |
| <a id="type-parameter-s"></a> <code class="sdk-type">S extends string</code> | The substring. |

## Since

3.0.0
