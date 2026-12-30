[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-string](../README.md) / isJSONString

# Function: isJSONString()

```ts
function isJSONString(value: unknown): value is JSONString;
```

Defined in: [packages/util-string/src/guards/is-json-string.ts:32](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-string/src/guards/is-json-string.ts#L32)

Detects whether `value` is a string that `JSON.parse` can read.

Any JSON text passes, not only an object: `1`, `null` and `"a"` do too.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is JSONString`

`true` if `value` is a JSON string; else, `false`.

## Since

3.0.0

## Example

```ts
import { isJSONString } from '@openinf/util-string';

isJSONString('{"a":1}'); // ↪ true

isJSONString('{a:1}'); // ↪ false

isJSONString(''); // ↪ false
```
