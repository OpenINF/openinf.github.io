[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / isPromise

# Function: isPromise()

```ts
function isPromise(value: unknown): value is Promise<unknown>;
```

Defined in: [packages/util-types/src/guards/is-promise.ts:35](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-types/src/guards/is-promise.ts#L35)

Detects whether `value` is classified as a
[`Promise`](https://mdn.io/Global_Objects/Promise).
Where the host has `node:util`, this asks it, and the answer is certain.
Elsewhere, as in a browser, it is a tag-and-shape heuristic. That avoids
calling ordinary getters, but a carefully constructed object or proxy can
produce false positives, and a genuine one given another
`Symbol.toStringTag` is refused. Do not use it as a security boundary.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is Promise<unknown>`

`true` if `value` is a `Promise`; else, `false`.

## Since

2.0.0

## Example

```ts
import { isPromise } from '@openinf/util-types';

isPromise({ then: function() {} }); // ↪ false

isPromise(Promise.resolve(100)); // ↪ true

isPromise(100); // ↪ false
```
