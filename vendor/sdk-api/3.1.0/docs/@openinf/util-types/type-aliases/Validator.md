[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / Validator

# Type Alias: Validator

```ts
type Validator = ((value: unknown) => boolean) & HasExpectation & HasJsonSchema;
```

Defined in: [packages/util-core/src/types.ts:89](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-core/src/types.ts#L89)

A function that performs a validation on an unknown value and returns a
boolean.

## Since

3.0.0
