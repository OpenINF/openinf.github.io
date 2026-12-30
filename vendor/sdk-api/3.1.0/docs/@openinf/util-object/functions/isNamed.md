[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / isNamed

# Function: isNamed()

```ts
function isNamed(value: unknown): value is Named;
```

Defined in: [packages/util-object/src/guards/is-named.ts:31](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/guards/is-named.ts#L31)

Detects whether `value` is an object, other than a function, with a `name`
property of type `string`, its own or inherited.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is Named`

`true` if `value` is a named object; else, `false`.

## Since

3.0.0

## Example

```ts
import { isNamed } from '@openinf/util-object';

isNamed({ name: 'Derek' }); // ↪ true

isNamed({ name: 1000 }); // ↪ false

isNamed({ name: undefined }); // ↪ false
```
