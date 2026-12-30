[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / HostInstance

# Type Alias: HostInstance\<TName *extends* `string`\>

```ts
type HostInstance<TName extends string> =
  typeof globalThis extends Record<
    TName,
    {
      prototype: infer T;
    }
  >
    ? T
    : object;
```

Defined in: [packages/util-types/src/types.ts:62](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-types/src/types.ts#L62)

An instance of a class that the host defines, such as `Blob`. It is `object`
where the project has no types for the host, so that using a guard for one does
not take `dom` in `lib` or `@types/node`.

## Type Parameters

| Type Parameter | Description |
| ------ | ------ |
| <a id="type-parameter-tname"></a> <code class="sdk-type">TName extends string</code> | The name of the class on the global object. |

## Since

3.0.0
