[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / isReadableStream

# Function: isReadableStream()

```ts
function isReadableStream(value: unknown): value is ReadableStream<any>;
```

Defined in: [packages/util-types/src/guards/is-readable-stream.ts:28](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-types/src/guards/is-readable-stream.ts#L28)

Detects whether `value` is a web [`ReadableStream`](https://mdn.io/API/ReadableStream), such as the body of a
`Response`. A stream of Node.js's own `node:stream` is not.

What only the constructor can give an object is looked for, so a look-alike is
refused. Where the host has no `ReadableStream`, nothing passes.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is ReadableStream<any>`

`true` if `value` is a ReadableStream object; else, `false`.

## Since

3.0.0

## Example

```ts
import { isReadableStream } from '@openinf/util-types';

isReadableStream(new ReadableStream()); // ↪ true

isReadableStream({}); // ↪ false
```
