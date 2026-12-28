[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-text](../README.md) / stringify

# Function: stringify()

```ts
function stringify(token: unknown): string;
```

Defined in: [packages/util-text/src/helpers/stringify.ts:35](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-text/src/helpers/stringify.ts#L35)

Returns a human-readable string representation of `token`.

A string comes back as it is. Anything with an `overriddenName` of its own,
or a non-empty `name` of its own as a function or a class has, is
represented by it, and everything else by the first line of what `String`
makes of it.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `token` | `unknown` | The value to stringify. |

## Returns

`string`

The string representation.

## Since

3.0.0

## Example

```ts
import { stringify } from '@openinf/util-text';

stringify('plain'); // ↪ 'plain'
stringify(undefined); // ↪ 'undefined'
stringify(Math.max); // ↪ 'max'
stringify(new Error('a\nb')); // ↪ 'Error: a'
```
