[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / equalOwnProperties

# Function: equalOwnProperties()

```ts
function equalOwnProperties<T>(
  left: Record<string, T> | undefined,
  right: Record<string, T> | undefined,
  equalityComparer?: (a: T, b: T) => boolean,
): boolean;
```

Defined in: [packages/util-object/src/guards/equal-own-properties.ts:24](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-object/src/guards/equal-own-properties.ts#L24)

Performs a shallow equality comparison of the contents of two map-likes.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> `T` |

## Parameters

| Parameter | Type | Default value | Description |
| ------ | ------ | ------ | ------ |
| `left` | <code class="sdk-type">Record\<string, T\> \| undefined</code> | - | A map-like whose properties should be compared. |
| `right` | <code class="sdk-type">Record\<string, T\> \| undefined</code> | - | A map-like whose properties should be compared. |
| `equalityComparer?` | <code class="sdk-type">(a: T, b: T) => boolean</code> | `_equateValues` | A comparer function. Defaults to strict equality. |

## Returns

`boolean`

`true` if the two map-likes are shallowly equal; else, `false`.

## Since

3.0.0

## Example

```ts
import { equalOwnProperties } from '@openinf/util-object';

equalOwnProperties({ a: 1, b: 2 }, { b: 2, a: 1 }); // ↪ true
equalOwnProperties({ a: 1 }, { a: 1, b: 2 }); // ↪ false
equalOwnProperties({ a: 'x' }, { a: 'X' }, (l, r) => l.toLowerCase() === r.toLowerCase()); // ↪ true
```
