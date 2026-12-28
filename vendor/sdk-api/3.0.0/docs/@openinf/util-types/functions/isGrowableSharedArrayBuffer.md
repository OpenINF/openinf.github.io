[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / isGrowableSharedArrayBuffer

# Function: isGrowableSharedArrayBuffer()

```ts
function isGrowableSharedArrayBuffer(value: unknown): boolean;
```

Defined in: [packages/util-types/src/guards/is-growable-shared-array-buffer.ts:43](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-types/src/guards/is-growable-shared-array-buffer.ts#L43)

Detects whether `value` is a
[`SharedArrayBuffer`](https://mdn.io/Global_Objects/SharedArrayBuffer) that
can grow, which is one constructed with a `maxByteLength`, section 25.2 of
the specification.

A shared buffer grows and never shrinks, which is why the specification
calls this growable rather than resizable. The check reads the captured
`growable` getter, which needs the internal slot only a `SharedArrayBuffer`
has, so an `ArrayBuffer` says `false` even when it is resizable. In a
runtime without `SharedArrayBuffer`, which a page without cross-origin
isolation is, nothing passes.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`boolean`

`true` if `value` is a growable `SharedArrayBuffer`; else, `false`.

## Since

3.0.0

## Example

```ts
import { isGrowableSharedArrayBuffer } from '@openinf/util-types';

const growable = new SharedArrayBuffer(8, { maxByteLength: 16 });

isGrowableSharedArrayBuffer(growable); // ↪ true

isGrowableSharedArrayBuffer(new SharedArrayBuffer(8)); // ↪ false
```
