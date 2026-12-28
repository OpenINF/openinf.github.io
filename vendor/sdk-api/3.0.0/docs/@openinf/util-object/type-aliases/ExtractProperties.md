[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / ExtractProperties

# Type Alias: ExtractProperties\<T *extends* [`PropertyValidators`](../interfaces/PropertyValidators.md)\>

```ts
type ExtractProperties<T extends PropertyValidators> = {
  [TP in keyof T]: T[TP] extends Guard<infer U> ? U : unknown;
};
```

Defined in: [packages/util-object/src/guards/has-properties.ts:14](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-object/src/guards/has-properties.ts#L14)

Extract an object of types from an object of guards.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> <code class="sdk-type">T extends [PropertyValidators](../interfaces/PropertyValidators.md)</code> |

## Since

3.0.0
