[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util](../README.md) / validateBuffer

# Function: validateBuffer()

```ts
function validateBuffer(
  buffer: unknown,
  argName?: string,
): asserts buffer is ArrayBufferView<ArrayBufferLike>;
```

Defined in: [packages/util/src/validators/validate-buffer.ts:46](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util/src/validators/validate-buffer.ts#L46)

Asserts that `buffer` is a `Buffer`, `TypedArray`, or `DataView`.

The name is Node's, and so is its meaning: an argument called `buffer` is
any view over bytes rather than a `Buffer` in particular. `fs.read` and its
neighbors document theirs as `Buffer | TypedArray | DataView` and accept a
`Uint8Array`, and Node, Deno and Bun all implement this same check under
this same name. So does this. For the narrower question of whether a value
is a Node `Buffer` specifically, which is what unlocks methods like
`toString('utf8')` that a plain `Uint8Array` does not have, use `isBuffer`.

A bare `ArrayBuffer` is refused either way. It holds the bytes but is not a
view onto them, and has no way to read one.

Takes `unknown` rather than `Buffer`: the whole point is to check a value
whose type is not yet known, so requiring the caller to already have a
`Buffer` would defeat it.

## Parameters

| Parameter | Type | Default value | Description |
| ------ | ------ | ------ | ------ |
| `buffer` | `unknown` | - | The value to validate. |
| `argName?` | `string` | `'buffer'` | The argument name to report in the error message. |

## Returns

`asserts buffer is ArrayBufferView<ArrayBufferLike>`

## Since

3.0.0

## Throws

if `buffer` is not buffer-like.

## Example

```ts
import { validateBuffer } from '@openinf/util';

validateBuffer(new Uint8Array(4), 'data'); // passes

try {
  validateBuffer(new ArrayBuffer(4), 'data');
} catch (error) {
  (error as { code?: string }).code; // ↪ 'ERR_INVALID_ARG_TYPE'
}
```
