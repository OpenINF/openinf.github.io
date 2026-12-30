[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-array](../README.md) / isFloat16Array

# Function: isFloat16Array()

```ts
function isFloat16Array(value: unknown): value is Float16Array<ArrayBufferLike>;
```

Defined in: [packages/util-array/src/guards/is-float16-array.ts:24](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-array/src/guards/is-float16-array.ts#L24)

Detects whether `value` is classified as a
[`Float16Array`](https://mdn.io/Global_Objects/Float16Array), the typed
array ES2025 added. Node.js has it from release 24; on an earlier one,
nothing is a `Float16Array`, so this returns `false`.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is Float16Array<ArrayBufferLike>`

`true` if `value` is a `Float16Array`; else, `false`.

## Since

3.0.0

## Example

```ts
import { isFloat16Array } from '@openinf/util-array';

isFloat16Array(new Float16Array()); // ↪ true

isFloat16Array([]); // ↪ false
```
