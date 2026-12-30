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

Defined in: [packages/util-types/src/guards/is-json-value.ts:11](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-types/src/guards/is-json-value.ts#L11)

A value that JSON can hold.

## Since

3.0.0
