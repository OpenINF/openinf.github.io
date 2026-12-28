[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-core](../README.md) / Refused

# Type Alias: Refused\<V, T\>

```ts
type Refused<V, T> = unknown extends V
  ? Extract<Refused<Primitive | object, T>, V>
  : RefusedMember<V, T, [Extract<V, T>] extends [never] ? false : true>;
```

Defined in: [packages/util-core/src/guards/not.ts:37](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-core/src/guards/not.ts#L37)

What is left of a type when another one is refused. A type that fits the
refused one only partly, such as `string` where that is `'a'`, gets a tag:
some of its values pass and others do not, so it has to stay on both sides.

An object can also have what two unrelated types ask for. In a union that
names the refused type, such as `Map | Set`, its other members are taken not
to, which is how TypeScript narrows a union itself.

## Type Parameters

| Type Parameter | Description |
| ------ | ------ |
| <a id="type-parameter-v"></a> `V` | The type of the value. |
| <a id="type-parameter-t"></a> `T` | The type that is refused. |

## Since

3.0.0
