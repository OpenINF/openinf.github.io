[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / JSONValue

# Type Alias: JSONValue

```ts
type JSONValue =
  | string
  | number
  | boolean
  | null
  | JSONValue[]
  | {
      [key: string]: JSONValue;
    };
```

Defined in: [packages/util-types/src/guards/is-json-value.ts:11](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-types/src/guards/is-json-value.ts#L11)

A value that JSON can hold.

## Since

3.0.0
