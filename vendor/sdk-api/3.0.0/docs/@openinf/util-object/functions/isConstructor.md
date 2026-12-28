[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / isConstructor

# Function: isConstructor()

```ts
function isConstructor(value: unknown): value is AnyConstructor;
```

Defined in: [packages/util-object/src/guards/is-constructor.ts:25](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-object/src/guards/is-constructor.ts#L25)

Detects whether `value` can be called with `new`.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is AnyConstructor`

`true` if `value` is a constructor; else, `false`.

## Since

3.0.0

## Example

```ts
import { isConstructor } from '@openinf/util-object';

class Foo {}

isConstructor(Foo); // ↪ true

isConstructor(() => {}); // ↪ false

isConstructor(Array.prototype.map); // ↪ false
```
