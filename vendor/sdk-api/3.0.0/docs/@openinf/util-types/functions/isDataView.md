[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / isDataView

# Function: isDataView()

```ts
function isDataView(value: unknown): value is DataView<ArrayBufferLike>;
```

Defined in: [packages/util-types/src/guards/is-data-view.ts:25](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-types/src/guards/is-data-view.ts#L25)

Detects whether `value` is classified as a
[`DataView`](https://mdn.io/Global_Objects/DataView).

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is DataView<ArrayBufferLike>`

`true` if `value` is a `DataView`; else, `false`.

## Since

2.0.0

## Example

```ts
import { isDataView } from '@openinf/util-types';

isDataView(new DataView(new ArrayBuffer(16))); // ↪ true

isDataView([]); // ↪ false
```
