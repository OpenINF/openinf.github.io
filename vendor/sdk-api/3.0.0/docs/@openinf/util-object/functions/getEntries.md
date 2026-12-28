[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / getEntries

# Function: getEntries()

```ts
function getEntries<T>(obj: MapLike<T>): [string, T][];
```

Defined in: [packages/util-object/src/helpers/get-entries.ts:23](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-object/src/helpers/get-entries.ts#L23)

Gets the key/value pairs of the own enumerable properties of an object.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> `T` |

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `obj` | <code class="sdk-type">[MapLike](../interfaces/MapLike.md)\<T\></code> | The object to read. |

## Returns

<code class="sdk-type">\[string, T\][]</code>

An array of `[key, value]` pairs, one per own enumerable property.

## Since

3.0.0

## Example

```ts
import { getEntries } from '@openinf/util-object';

getEntries({ a: 1, b: 2 }).length; // ↪ 2
getEntries({ a: 1 })[0]; // ↪ ['a', 1]
```
