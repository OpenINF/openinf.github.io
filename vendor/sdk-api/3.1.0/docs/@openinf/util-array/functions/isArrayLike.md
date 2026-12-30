[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-array](../README.md) / isArrayLike

# Function: isArrayLike()

```ts
function isArrayLike(value: unknown): value is ArrayLike<unknown>;
```

Defined in: [packages/util-array/src/guards/is-array-like.ts:29](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-array/src/guards/is-array-like.ts#L29)

Checks if `value` is array-like. A value is considered array-like if it's
not a function and has a `value.length` that's an integer greater than or
equal to `0` and less than or equal to `Number.MAX_SAFE_INTEGER`.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is ArrayLike<unknown>`

`true` if `value` is array-like; else, `false`.

## Since

3.0.0

## Example

```ts
import { isArrayLike } from '@openinf/util-array';

isArrayLike([1, 2, 3]); // ↪ true

isArrayLike({ 0: 'a', 1: 'b', length: 2 }); // ↪ true

isArrayLike('abc'); // ↪ true

isArrayLike(Function); // ↪ false
```
