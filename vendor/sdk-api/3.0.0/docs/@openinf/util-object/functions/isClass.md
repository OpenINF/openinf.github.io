[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / isClass

# Function: isClass()

```ts
function isClass(value: unknown): value is AnyConstructor;
```

Defined in: [packages/util-object/src/guards/is-class.ts:28](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-object/src/guards/is-class.ts#L28)

Detects whether `value` was written as a `class`.

A built-in such as `Map` and a constructor written as a `function` are not.
Use [isConstructor](isConstructor.md) for anything that works with `new`.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is AnyConstructor`

`true` if `value` is a class; else, `false`.

## Since

3.0.0

## Example

```ts
import { isClass } from '@openinf/util-object';

isClass(class {}); // ↪ true

isClass(Map); // ↪ false

isClass(function () {}); // ↪ false
```
