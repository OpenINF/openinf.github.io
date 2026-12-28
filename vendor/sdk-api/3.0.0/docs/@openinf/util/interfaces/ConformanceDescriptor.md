[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util](../README.md) / ConformanceDescriptor

# Interface: ConformanceDescriptor

Defined in: [packages/util/src/validators/validate-object.ts:16](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util/src/validators/validate-object.ts#L16)

Which borderline values `validateObject` accepts as an object.

## Since

3.0.0

## Properties

### allowArray?

```ts
allowArray?: boolean;
```

Defined in: [packages/util/src/validators/validate-object.ts:20](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util/src/validators/validate-object.ts#L20)

Whether an array is accepted. It is not by default.

***

### allowFunction?

```ts
allowFunction?: boolean;
```

Defined in: [packages/util/src/validators/validate-object.ts:22](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util/src/validators/validate-object.ts#L22)

Whether a function is accepted. It is not by default.

***

### nullable?

```ts
nullable?: boolean;
```

Defined in: [packages/util/src/validators/validate-object.ts:18](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util/src/validators/validate-object.ts#L18)

Whether `null` is accepted. It is not by default.
