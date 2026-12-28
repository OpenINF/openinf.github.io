[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-core](../README.md) / isPrimitive

# Function: isPrimitive()

```ts
function isPrimitive(value: unknown): value is Primitive;
```

Defined in: [packages/util-core/src/guards/is-primitive.ts:50](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-core/src/guards/is-primitive.ts#L50)

Detects whether `value` is of a
[**primitive**](https://mdn.io/Glossary/Primitive)
data type.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is Primitive`

`true` if `value` is a primitive; else, `false`.

## Since

3.0.0

## Example

```ts
import { isPrimitive } from '@openinf/util-core';

isPrimitive(0); // ↪ true

isPrimitive(new Number(0)); // ↪ false

isPrimitive('foo'); // ↪ true

isPrimitive(false); // ↪ true

isPrimitive(new Boolean(true)); // ↪ false

isPrimitive(null); // ↪ true

isPrimitive(undefined); // ↪ true

isPrimitive({}); // ↪ false

isPrimitive(() => {}); // ↪ false

isPrimitive(/^$/); // ↪ false

isPrimitive(new Date()); // ↪ false
```
