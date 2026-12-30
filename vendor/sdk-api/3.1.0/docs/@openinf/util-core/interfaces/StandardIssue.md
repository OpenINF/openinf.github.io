[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-core](../README.md) / StandardIssue

# Interface: StandardIssue

Defined in: [packages/util-core/src/helpers/to-standard-schema.ts:13](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-core/src/helpers/to-standard-schema.ts#L13)

One thing that is wrong with a value.

## Since

3.0.0

## Properties

### message

```ts
readonly message: string;
```

Defined in: [packages/util-core/src/helpers/to-standard-schema.ts:15](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-core/src/helpers/to-standard-schema.ts#L15)

What was expected.

***

### path

```ts
readonly path: readonly PropertyKey[];
```

Defined in: [packages/util-core/src/helpers/to-standard-schema.ts:17](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-core/src/helpers/to-standard-schema.ts#L17)

The keys that lead to what is wrong, from the outside in.
