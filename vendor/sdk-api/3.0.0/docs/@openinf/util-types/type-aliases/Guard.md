[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / Guard

# Type Alias: Guard\<T = `unknown`\>

```ts
type Guard<T = unknown> = ((value: unknown) => value is T) & HasExpectation;
```

Defined in: [packages/util-core/src/types.ts:68](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-core/src/types.ts#L68)

A function that performs a validation on an unknown value and returns a
boolean indicating the type of the value.

## Type Parameters

| Type Parameter | Default type |
| ------ | ------ |
| <a id="type-parameter-t"></a> `T` | `unknown` |

## Since

3.0.0
