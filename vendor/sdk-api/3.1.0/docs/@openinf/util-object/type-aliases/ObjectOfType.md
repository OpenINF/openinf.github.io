[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / ObjectOfType

# Type Alias: ObjectOfType\<T *extends* [`ObjectTypeName`](ObjectTypeName.md)\>

```ts
type ObjectOfType<T extends ObjectTypeName> = T extends ObjectTypeName
  ? Tagged<object, `__${T}__`>
  : never;
```

Defined in: [packages/util-object/src/types.ts:564](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/types.ts#L564)

An object whose tag, as `getObjectType` reports it, is `T`.

## Type Parameters

| Type Parameter | Description |
| ------ | ------ |
| <a id="type-parameter-t"></a> <code class="sdk-type">T extends [ObjectTypeName](ObjectTypeName.md)</code> | The type name. |

## Since

3.0.0
