[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / isExternal

# Function: isExternal()

```ts
function isExternal(value: unknown): boolean;
```

Defined in: [packages/util-types/src/guards/is-external.ts:25](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-types/src/guards/is-external.ts#L25)

Detects whether `value` is a native `External` value.

An `External` value wraps a native pointer that an addon hands to JavaScript,
and the language has no way to recognize one. This asks the host, and is
always `false` where there is no `node:util`, as in a browser.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`boolean`

`true` if `value` is an `External` value; else, `false`.

## Since

3.0.0

## Example

```ts
import { isExternal } from '@openinf/util-types';

isExternal({}); // ↪ false
```
