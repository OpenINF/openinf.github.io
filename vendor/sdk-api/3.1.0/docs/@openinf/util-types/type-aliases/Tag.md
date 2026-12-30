[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / Tag

# Type Alias: Tag\<T *extends* `string`\>

```ts
type Tag<T extends string> = { [K in T]: void };
```

Defined in: [packages/util-core/src/types.ts:192](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-core/src/types.ts#L192)

The phantom property a [Tagged](Tagged.md) type carries.

Exists only in the type system; there is no such property at runtime.

## Type Parameters

| Type Parameter | Description |
| ------ | ------ |
| <a id="type-parameter-t"></a> <code class="sdk-type">T extends string</code> | The tag's unique string name. |

## Since

3.0.0
