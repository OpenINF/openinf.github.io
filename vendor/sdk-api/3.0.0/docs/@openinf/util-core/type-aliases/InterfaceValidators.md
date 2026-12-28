[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-core](../README.md) / InterfaceValidators

# Type Alias: InterfaceValidators\<T *extends* `object`\>

```ts
type InterfaceValidators<T extends object> = [T] extends [never]
  ? never
  : SupportsInterface<T> extends true
    ? { [TP in keyof T]-?: Guard<Required<T>[TP]> }
    : never;
```

Defined in: [packages/util-core/src/guards/has-interface.ts:34](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-core/src/guards/has-interface.ts#L34)

Validators for every required property of a finite, non-callable interface.
Call signatures, constructors, index signatures, and unions cannot be
established by checking a fixed list of properties and are rejected.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> <code class="sdk-type">T extends object</code> |

## Since

3.0.0
