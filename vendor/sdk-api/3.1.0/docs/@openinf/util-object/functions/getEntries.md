[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / getEntries

# Function: getEntries()

## Call Signature

```ts
function getEntries<T>(obj: MapLike<T>): [string, T][];
```

Defined in: [packages/util-object/src/helpers/get-entries.ts:24](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/helpers/get-entries.ts#L24)

Gets the key/value pairs of the own enumerable properties of an object.

### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> `T` |

### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `obj` | <code class="sdk-type">[MapLike](../interfaces/MapLike.md)\<T\></code> | The object to read. |

### Returns

<code class="sdk-type">\[string, T\][]</code>

An array of `[key, value]` pairs, one per own enumerable property.

### Since

3.0.0

### Example

```ts
import { getEntries } from '@openinf/util-object';

getEntries({ a: 1, b: 2 }).length; // ↪ 2
getEntries({ a: 1 })[0]; // ↪ ['a', 1]
```

## Call Signature

```ts
function getEntries<T extends _StringKeyed>(obj: T): [string, _ValueOf<T>][];
```

Defined in: [packages/util-object/src/helpers/get-entries.ts:25](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/helpers/get-entries.ts#L25)

Gets the key/value pairs of the own enumerable properties of an object.

### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t-1"></a> <code class="sdk-type">T extends \_StringKeyed</code> |

### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `obj` | `T` | The object to read. |

### Returns

<code class="sdk-type">\[string, \_ValueOf\<T\>\][]</code>

An array of `[key, value]` pairs, one per own enumerable property.

### Since

3.0.0

### Example

```ts
import { getEntries } from '@openinf/util-object';

getEntries({ a: 1, b: 2 }).length; // ↪ 2
getEntries({ a: 1 })[0]; // ↪ ['a', 1]
```
