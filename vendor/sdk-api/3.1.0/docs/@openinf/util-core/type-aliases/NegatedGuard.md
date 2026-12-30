[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-core](../README.md) / NegatedGuard

# Type Alias: NegatedGuard\<T\>

```ts
type NegatedGuard<T> = <V>(value: V) => value is Refused<V, T>;
```

Defined in: [packages/util-core/src/guards/not.ts:49](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-core/src/guards/not.ts#L49)

A guard for everything that another one refuses. It carries an expectation,
which this type leaves out: TypeScript only infers `Array.prototype.filter`'s
result from a generic function that has no other members.

## Type Parameters

| Type Parameter | Description |
| ------ | ------ |
| <a id="type-parameter-t"></a> `T` | The type that the other guard is for. |

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-__typev"></a> `V` |

## Parameters

| Parameter | Type |
| ------ | ------ |
| `value` | `V` |

## Returns

`value is Refused<V, T>`

## Since

3.0.0
