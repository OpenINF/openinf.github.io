[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-number](../README.md) / isLength

# Function: isLength()

```ts
function isLength(value: unknown): value is Length;
```

Defined in: [packages/util-number/src/guards/is-length.ts:37](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-number/src/guards/is-length.ts#L37)

Checks if `value` is a valid array-like length.

**Note:** This method is loosely based on
[`ToLength`](http://ecma-international.org/ecma-262/11.0/#sec-tolength).

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is Length`

`true` if `value` is a valid length; else, `false`.

## Since

3.0.0

## Example

```ts
import { isLength } from '@openinf/util-number';

isLength(3); // ↪ true

isLength(Number.MIN_VALUE); // ↪ false

isLength(Infinity); // ↪ false

isLength('3'); // ↪ false
```
