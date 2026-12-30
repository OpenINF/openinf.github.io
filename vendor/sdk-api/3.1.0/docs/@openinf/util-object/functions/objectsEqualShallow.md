[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / objectsEqualShallow

# Function: objectsEqualShallow()

## Call Signature

```ts
function objectsEqualShallow<T>(
  obj1: Record<string, T> | null | undefined,
  obj2: Record<string, T> | null | undefined,
): boolean;
```

Defined in: [packages/util-object/src/guards/objects-equal-shallow.ts:22](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/guards/objects-equal-shallow.ts#L22)

Performs a shallow equality comparison of the contents of two map-likes.

### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> `T` |

### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `obj1` | <code class="sdk-type">Record\<string, T\> \| null \| undefined</code> | A map-like whose properties should be compared. |
| `obj2` | <code class="sdk-type">Record\<string, T\> \| null \| undefined</code> | A map-like whose properties should be compared. |

### Returns

`boolean`

`true` if the two map-likes have the same enumerable keys, own or
inherited, holding strictly equal values; else, `false`.

### Since

1.0.0

### Example

```ts
import { objectsEqualShallow } from '@openinf/util-object';

objectsEqualShallow({ a: 1 }, { a: 1 }); // ↪ true
objectsEqualShallow({ a: [] }, { a: [] }); // ↪ false, two different arrays
```

## Call Signature

```ts
function objectsEqualShallow(
  obj1: _StringKeyed | null | undefined,
  obj2: _StringKeyed | null | undefined,
): boolean;
```

Defined in: [packages/util-object/src/guards/objects-equal-shallow.ts:26](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/guards/objects-equal-shallow.ts#L26)

Performs a shallow equality comparison of the contents of two map-likes.

### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `obj1` | <code class="sdk-type">\_StringKeyed \| null \| undefined</code> | A map-like whose properties should be compared. |
| `obj2` | <code class="sdk-type">\_StringKeyed \| null \| undefined</code> | A map-like whose properties should be compared. |

### Returns

`boolean`

`true` if the two map-likes have the same enumerable keys, own or
inherited, holding strictly equal values; else, `false`.

### Since

1.0.0

### Example

```ts
import { objectsEqualShallow } from '@openinf/util-object';

objectsEqualShallow({ a: 1 }, { a: 1 }); // ↪ true
objectsEqualShallow({ a: [] }, { a: [] }); // ↪ false, two different arrays
```
