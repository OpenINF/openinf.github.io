[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-core](../README.md) / HasJsonSchema

# Interface: HasJsonSchema

Defined in: [packages/util-core/src/types.ts:66](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-core/src/types.ts#L66)

An object that can say in JSON Schema which values it accepts.

## Since

3.1.0

## Properties

### jsonSchema?

```ts
jsonSchema?:
  | Readonly<Record<string, unknown>>
  | ((
      of: (validator: Validator, key?: PropertyKey) => JsonSchema,
      target: string,
    ) => JsonSchema);
```

Defined in: [packages/util-core/src/types.ts:75](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-core/src/types.ts#L75)

The JSON Schema of the values it accepts, for a library that asks for one.

A guard made from others has a function that makes it. That is called with
another function, which gives the JSON Schema of each of the others, and with
the version of JSON Schema that is asked for. What it gives becomes part of a
bigger one, so a `$ref` in it has to come from that other function.
