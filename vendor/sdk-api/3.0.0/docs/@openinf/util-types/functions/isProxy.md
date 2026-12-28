[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / isProxy

# Function: isProxy()

```ts
function isProxy(value: unknown): boolean;
```

Defined in: [packages/util-types/src/guards/is-proxy.ts:29](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-types/src/guards/is-proxy.ts#L29)

Detects whether `value` is a
[`Proxy`](https://mdn.io/Global_Objects/Proxy) instance.

The language gives no way to ask, so this asks the host: Node.js, Deno and Bun
can tell any proxy apart, and no trap runs. Where there is no `node:util`, as
in a browser, only a revoked proxy is detected, or one wrapping a revoked
proxy, so `false` does not establish there that a value is not a proxy.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`boolean`

`true` if `value` is detected to be a proxy; otherwise, `false`.

## Since

3.0.0

## Example

```ts
import { isProxy } from '@openinf/util-types';

isProxy(new Proxy([], {})); // ↪ true
isProxy([]); // ↪ false
```
