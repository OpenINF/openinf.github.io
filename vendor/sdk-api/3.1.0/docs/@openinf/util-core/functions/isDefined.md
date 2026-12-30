[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-core](../README.md) / isDefined

# Function: isDefined()

```ts
function isDefined<T>(value: void | T | null | undefined): value is T;
```

Defined in: [packages/util-core/src/guards/is-defined.ts:22](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-core/src/guards/is-defined.ts#L22)

Detects whether `value` is _defined_, which passes for all value types
other than `undefined` and `null`.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> `T` |

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | <code class="sdk-type">void \| T \| null \| undefined</code> | The value to identify. |

## Returns

`value is T`

`true` if `value` is not `undefined` or `null`; else, `false`.

## Since

3.0.0

## Example

```ts
import { isDefined } from '@openinf/util-core';

isDefined(void 0); // ↪ false

isDefined(undefined); // ↪ false

isDefined(null); // ↪ false
```
