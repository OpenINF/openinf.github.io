[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / ExtractProperties

# Type Alias: ExtractProperties\<T *extends* [`PropertyValidators`](../interfaces/PropertyValidators.md)\>

```ts
type ExtractProperties<T extends PropertyValidators> = {
  [TP in keyof T]: T[TP] extends Guard<infer U>
    ? | U
      | ([Extract<T[TP], Pick<OptionalGuard, 'isOptional'>>] extends [never]
          ? never
          : undefined)
    : unknown;
};
```

Defined in: [packages/util-object/src/guards/has-properties.ts:15](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/guards/has-properties.ts#L15)

Extract an object of types from an object of guards. A property that its guard
lets be left out includes `undefined`, which is what reading it gives.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> <code class="sdk-type">T extends [PropertyValidators](../interfaces/PropertyValidators.md)</code> |

## Since

3.0.0
