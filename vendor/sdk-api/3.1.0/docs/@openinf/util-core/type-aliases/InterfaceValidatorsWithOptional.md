[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-core](../README.md) / InterfaceValidatorsWithOptional

# Type Alias: InterfaceValidatorsWithOptional\<T *extends* `object`\>

```ts
type InterfaceValidatorsWithOptional<T extends object> = [
  InterfaceValidators<T>,
] extends [never]
  ? never
  : {
      [TP in keyof T]-?: {} extends Pick<T, TP>
        ? Record<TP, undefined> extends Pick<T, TP>
          ? OptionalGuard<T[TP]>
          : Guard<Required<T>[TP]> & Pick<OptionalGuard, 'isOptional'>
        : PropertyGuard<T[TP]>;
    };
```

Defined in: [packages/util-core/src/guards/has-interface.ts:60](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-core/src/guards/has-interface.ts#L60)

Validators for every property of an interface whose optional properties may be
left out, so that each of those has a guard from [optional](../functions/optional.md). The kinds
of interface that [InterfaceValidators](InterfaceValidators.md) rejects are rejected here too.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> <code class="sdk-type">T extends object</code> |

## Since

3.1.0
