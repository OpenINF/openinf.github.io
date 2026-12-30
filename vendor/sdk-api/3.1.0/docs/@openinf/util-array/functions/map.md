[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-array](../README.md) / map

# Function: map()

## Call Signature

```ts
function map<T, R>(
  elems: ArrayLike<T> | Record<string, T>,
  callback: (elem: T, key: string | number, arg: unknown) => R,
  arg?: unknown,
): (NonNullable<R> extends readonly InnerArr[] ? InnerArr : NonNullable<R>)[];
```

Defined in: [packages/util-array/src/helpers/map.ts:38](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-array/src/helpers/map.ts#L38)

Translates the elements of an array-like or object into a new array,
flattening any nested arrays produced by `callback` one level deep. A
`null` or `undefined` result is left out.

### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> `T` |
| <a id="type-parameter-r"></a> `R` |

### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `elems` | <code class="sdk-type">ArrayLike\<T\> \| Record\<string, T\></code> | The array-like or object to map over. |
| `callback` | <code class="sdk-type">(elem: T, key: string \| number, arg: unknown) => R</code> | The function used to translate each element. |
| `arg?` | `unknown` | An extra argument passed through to `callback`; for internal usage only. |

### Returns

<code class="sdk-type">(NonNullable\<R\> extends readonly InnerArr[] ? InnerArr : NonNullable\<R\>)[]</code>

The mapped, one-level-flattened array.

### Since

3.0.0

### Example

```ts
import { map } from '@openinf/util-array';

map([1, 2, 3], (n) => (n === 2 ? null : [n, n])); // ↪ [1, 1, 3, 3]
map({ a: 1, b: 2 }, (n, key) => `${key}=${n}`); // ↪ ['a=1', 'b=2']
```

## Call Signature

```ts
function map<T extends object & object, R>(
  elems: T,
  callback: (elem: ValueOf<T>, key: string | number, arg: unknown) => R,
  arg?: unknown,
): (NonNullable<R> extends readonly InnerArr[] ? InnerArr : NonNullable<R>)[];
```

Defined in: [packages/util-array/src/helpers/map.ts:43](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-array/src/helpers/map.ts#L43)

Translates the elements of an array-like or object into a new array,
flattening any nested arrays produced by `callback` one level deep. A
`null` or `undefined` result is left out.

### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t-1"></a> <code class="sdk-type">T extends object & object</code> |
| <a id="type-parameter-r-1"></a> `R` |

### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `elems` | `T` | The array-like or object to map over. |
| `callback` | <code class="sdk-type">(elem: ValueOf\<T\>, key: string \| number, arg: unknown) => R</code> | The function used to translate each element. |
| `arg?` | `unknown` | An extra argument passed through to `callback`; for internal usage only. |

### Returns

<code class="sdk-type">(NonNullable\<R\> extends readonly InnerArr[] ? InnerArr : NonNullable\<R\>)[]</code>

The mapped, one-level-flattened array.

### Since

3.0.0

### Example

```ts
import { map } from '@openinf/util-array';

map([1, 2, 3], (n) => (n === 2 ? null : [n, n])); // ↪ [1, 1, 3, 3]
map({ a: 1, b: 2 }, (n, key) => `${key}=${n}`); // ↪ ['a=1', 'b=2']
```
