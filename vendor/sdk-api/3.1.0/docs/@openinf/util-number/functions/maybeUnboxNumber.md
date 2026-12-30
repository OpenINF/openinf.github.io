[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-number](../README.md) / maybeUnboxNumber

# Function: maybeUnboxNumber()

```ts
function maybeUnboxNumber(value: number | Number): number;
```

Defined in: [packages/util-number/src/maybe-unbox-number.ts:27](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-number/src/maybe-unbox-number.ts#L27)

Unboxes a number if it is a boxed primitive object.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | <code class="sdk-type">number \| Number</code> | A number primitive or number boxed primitive. |

## Returns

`number`

A number primitive.

## Since

3.0.0

## Example

```ts
import { maybeUnboxNumber } from '@openinf/util-number';

// oxlint-disable-next-line no-new-wrappers -- a boxed number is the point
maybeUnboxNumber(new Number(7)); // ↪ 7
maybeUnboxNumber(7); // ↪ 7
```
