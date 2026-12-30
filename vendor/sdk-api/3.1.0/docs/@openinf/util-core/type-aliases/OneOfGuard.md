[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-core](../README.md) / OneOfGuard

# Type Alias: OneOfGuard\<T *extends* readonly `unknown`[]\>

```ts
type OneOfGuard<T extends readonly unknown[]> =
  IsKnown<T> extends true
    ? Guard<T[number]>
    : [Extract<T[number], null | undefined>] extends [never]
      ? Guard<Tagged<T[number], '__OneOf__'>>
      : Validator;
```

Defined in: [packages/util-core/src/guards/is-one-of.ts:54](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-core/src/guards/is-one-of.ts#L54)

The guard that [isOneOf](../functions/isOneOf.md) makes. Where the compiler knows every value,
it narrows to them. Where it only knows their type, such as `string[]`, the
guard also refuses values of that type, so it narrows to a tagged type and
leaves the type of what it refuses alone. A tag cannot go on `null` and
`undefined`; a list that may hold them makes a check that does not narrow.

All such guards share the one tag, since the compiler can't tell their lists
apart. Once a value has passed one of them, don't go by its type where
another refuses it.

## Type Parameters

| Type Parameter | Description |
| ------ | ------ |
| <a id="type-parameter-t"></a> <code class="sdk-type">T extends readonly unknown[]</code> | The type of the list of values. |

## Since

3.0.0
