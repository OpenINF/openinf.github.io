[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / Guard

# Type Alias: Guard\<T = `unknown`\>

```ts
type Guard<T = unknown> = ((value: unknown) => value is T) &
  HasExpectation &
  HasJsonSchema;
```

Defined in: [packages/util-core/src/types.ts:99](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-core/src/types.ts#L99)

A function that performs a validation on an unknown value and returns a
boolean indicating the type of the value.

## Type Parameters

| Type Parameter | Default type |
| ------ | ------ |
| <a id="type-parameter-t"></a> `T` | `unknown` |

## Since

3.0.0
