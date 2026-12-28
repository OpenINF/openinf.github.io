[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / isJSONValue

# Function: isJSONValue()

```ts
function isJSONValue(value: unknown): value is JSONValue;
```

Defined in: [packages/util-types/src/guards/is-json-value.ts:47](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-types/src/guards/is-json-value.ts#L47)

Detects whether `value` can be written as JSON and read back the same: `null`, a
boolean, a string, a finite number, or an array or plain object with nothing
but such values in it.

`JSON.stringify` turns anything else into something different or leaves it out:
`undefined`, `NaN`, a `Date`, a `Map`, a hole in an array, a property with a
symbol key. Only `-0` passes and still changes, to `0`. An object that
contains itself, which it throws for, is refused.

A property with a getter is refused whatever it returns. A getter is code: it
can answer differently the next time, or change what was already checked.
So can a proxy, but not every host can tell that a value is one. A proxy is
checked by the answers it gives.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is JSONValue`

`true` if `value` is a JSON value; else, `false`.

## Since

3.0.0

## Example

```ts
import { isJSONValue } from '@openinf/util-types';

isJSONValue({ a: [1, 'b', null] }); // ↪ true

isJSONValue({ a: undefined }); // ↪ false

isJSONValue(new Date()); // ↪ false
```
