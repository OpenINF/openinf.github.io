[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-string](../README.md) / isStringObject

# Function: isStringObject()

```ts
function isStringObject(value: unknown): value is object & String;
```

Defined in: [packages/util-string/src/guards/is-string-object.ts:25](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-string/src/guards/is-string-object.ts#L25)

Detects whether `value` is classified as a
[`String`](https://mdn.io/Global_Objects/String) boxed primitive object.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is object & String`

`true` if `value` is a `String` object; else, `false`.

## Since

3.0.0

## Example

```ts
import { isStringObject } from '@openinf/util-string';

isStringObject(new String('Foo')); // ↪ true

isStringObject('Foo'); // ↪ false
```
