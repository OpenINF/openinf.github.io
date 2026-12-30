[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / isInt16Array

# Function: isInt16Array()

```ts
function isInt16Array(value: unknown): value is Int16Array<ArrayBufferLike>;
```

Defined in: [packages/util-array/src/guards/is-int16-array.ts:22](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-array/src/guards/is-int16-array.ts#L22)

Detects whether `value` is classified as an
[`Int16Array`](https://mdn.io/Global_Objects/Int16Array).

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is Int16Array<ArrayBufferLike>`

`true` if `value` is an `Int16Array`; else, `false`.

## Since

3.0.0

## Example

```ts
import { isInt16Array } from '@openinf/util-array';

isInt16Array(new Int16Array()); // ↪ true

isInt16Array([]); // ↪ false
```
