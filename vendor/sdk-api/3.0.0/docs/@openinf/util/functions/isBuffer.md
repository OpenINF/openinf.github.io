[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util](../README.md) / isBuffer

# Function: isBuffer()

```ts
function isBuffer(value: unknown): value is Buffer<ArrayBufferLike>;
```

Defined in: [packages/util/src/guards/is-buffer.ts:30](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util/src/guards/is-buffer.ts#L30)

Alias for
[`Buffer.isBuffer()`](https://nodejs.org/dist/latest/docs/api/buffer.html#buffer_static_method_buffer_isbuffer_obj).
Detects whether `value` is classified as a
[`Buffer`](https://nodejs.org/dist/latest/docs/api/buffer.html) object.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is Buffer<ArrayBufferLike>`

`true` if `value` is a Buffer; else, `false`.

## Since

3.0.0

## Example

```ts
import { isBuffer } from '@openinf/util';

isBuffer({ length: 0 }); // ↪ false

isBuffer([]); // ↪ false

isBuffer(Buffer.from('foo')); // ↪ true

isBuffer(new Uint8Array(1024)); // ↪ false

isBuffer(Buffer.alloc(10)); // ↪ true
```
