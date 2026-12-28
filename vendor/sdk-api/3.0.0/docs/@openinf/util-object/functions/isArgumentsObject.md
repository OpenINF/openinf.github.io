[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / isArgumentsObject

# Function: isArgumentsObject()

```ts
function isArgumentsObject(value: unknown): value is IArguments;
```

Defined in: [packages/util-object/src/guards/is-arguments-object.ts:31](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-object/src/guards/is-arguments-object.ts#L31)

Detects whether `value` is an
[`arguments`](https://mdn.io/Reference/Functions/arguments) object.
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

`value is IArguments`

`true` if `value` is an `arguments` object; else, `false`.

## Since

3.0.0

## Example

```ts
import { isArgumentsObject } from '@openinf/util-object';

const args = (function () {
  return arguments;
})();

isArgumentsObject(args); // ↪ true

isArgumentsObject([1, 2, 3]); // ↪ false
```
