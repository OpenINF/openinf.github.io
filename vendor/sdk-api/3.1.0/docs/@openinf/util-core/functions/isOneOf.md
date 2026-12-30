[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-core](../README.md) / isOneOf

# Function: isOneOf()

```ts
function isOneOf<T extends readonly Primitive[]>(...values: T): OneOfGuard<T>;
```

Defined in: [packages/util-core/src/guards/is-one-of.ts:92](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-core/src/guards/is-one-of.ts#L92)

Creates a guard that tests if a value is one of a fixed set, such as the names
a setting can have. For the values of an `enum`, pass `...Object.values(E)`.

Values are compared as `Array.prototype.includes` does, so `NaN` is found and
`0` and `-0` are the same.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> <code class="sdk-type">T extends readonly [Primitive](../type-aliases/Primitive.md)[]</code> |

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| ...`values` | `T` | The values to accept. |

## Returns

<code class="sdk-type">[OneOfGuard](../type-aliases/OneOfGuard.md)\<T\></code>

The guard.

## Since

3.0.0

## Example

```ts
import { isOneOf } from '@openinf/util-core';

const isTheme = isOneOf('light', 'dark');

isTheme('dark'); // ↪ true

isTheme('blue'); // ↪ false
```
