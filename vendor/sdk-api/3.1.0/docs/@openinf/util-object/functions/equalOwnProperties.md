[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / equalOwnProperties

# Function: equalOwnProperties()

## Call Signature

```ts
function equalOwnProperties<T>(
  left: Record<string, T> | undefined,
  right: Record<string, T> | undefined,
  equalityComparer?: (a: T, b: T) => boolean,
): boolean;
```

Defined in: [packages/util-object/src/guards/equal-own-properties.ts:25](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/guards/equal-own-properties.ts#L25)

Performs a shallow equality comparison of the contents of two map-likes.

### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> `T` |

### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `left` | <code class="sdk-type">Record\<string, T\> \| undefined</code> | A map-like whose properties should be compared. |
| `right` | <code class="sdk-type">Record\<string, T\> \| undefined</code> | A map-like whose properties should be compared. |
| `equalityComparer?` | <code class="sdk-type">(a: T, b: T) => boolean</code> | A comparer function. Defaults to strict equality. |

### Returns

`boolean`

`true` if the two map-likes are shallowly equal; else, `false`.

### Since

3.0.0

### Example

```ts
import { equalOwnProperties } from '@openinf/util-object';

equalOwnProperties({ a: 1, b: 2 }, { b: 2, a: 1 }); // ↪ true
equalOwnProperties({ a: 1 }, { a: 1, b: 2 }); // ↪ false
equalOwnProperties({ a: 'x' }, { a: 'X' }, (l, r) => l.toLowerCase() === r.toLowerCase()); // ↪ true
```

## Call Signature

```ts
function equalOwnProperties<T extends _StringKeyed>(
  left: T | undefined,
  right: T | undefined,
  equalityComparer?: (a: _ValueOf<T>, b: _ValueOf<T>) => boolean,
): boolean;
```

Defined in: [packages/util-object/src/guards/equal-own-properties.ts:30](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/guards/equal-own-properties.ts#L30)

Performs a shallow equality comparison of the contents of two map-likes.

### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t-1"></a> <code class="sdk-type">T extends \_StringKeyed</code> |

### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `left` | <code class="sdk-type">T \| undefined</code> | A map-like whose properties should be compared. |
| `right` | <code class="sdk-type">T \| undefined</code> | A map-like whose properties should be compared. |
| `equalityComparer?` | <code class="sdk-type">(a: \_ValueOf\<T\>, b: \_ValueOf\<T\>) => boolean</code> | A comparer function. Defaults to strict equality. |

### Returns

`boolean`

`true` if the two map-likes are shallowly equal; else, `false`.

### Since

3.0.0

### Example

```ts
import { equalOwnProperties } from '@openinf/util-object';

equalOwnProperties({ a: 1, b: 2 }, { b: 2, a: 1 }); // ↪ true
equalOwnProperties({ a: 1 }, { a: 1, b: 2 }); // ↪ false
equalOwnProperties({ a: 'x' }, { a: 'X' }, (l, r) => l.toLowerCase() === r.toLowerCase()); // ↪ true
```
