[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / isWritableStream

# Function: isWritableStream()

```ts
function isWritableStream(value: unknown): value is WritableStream<any>;
```

Defined in: [packages/util-types/src/guards/is-writable-stream.ts:30](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-types/src/guards/is-writable-stream.ts#L30)

Detects whether `value` is a web [`WritableStream`](https://mdn.io/API/WritableStream). A stream of Node.js's
own `node:stream` is not.

What only the constructor can give an object is looked for, so a look-alike is
refused. Where the host has no `WritableStream`, nothing passes.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is WritableStream<any>`

`true` if `value` is a WritableStream object; else, `false`.

## Since

3.0.0

## Example

```ts
import { isWritableStream } from '@openinf/util-types';

isWritableStream(new WritableStream()); // ↪ true

isWritableStream({}); // ↪ false
```
