[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-core](../README.md) / isString

# Function: isString()

```ts
function isString(value: unknown): value is string;
```

Defined in: [packages/util-core/src/guards/is-string.ts:24](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-core/src/guards/is-string.ts#L24)

Detects whether `value` is classified as a
[`String`](https://mdn.io/Global_Objects/String) primitive.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is string`

`true` if `value` is a string; else, `false`.

## Since

3.0.0

## Example

```ts
import { isString } from '@openinf/util-core';

isString(''); // ↪ true

isString('foo'); // ↪ true

isString(new String('bar')); // ↪ false

isString(/baz/); // ↪ false
```
