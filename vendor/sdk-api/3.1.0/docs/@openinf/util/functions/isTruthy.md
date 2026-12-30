[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util](../README.md) / isTruthy

# Function: isTruthy()

```ts
function isTruthy<T>(
  value: T,
): value is Exclude<T, false | '' | 0 | 0n | null | undefined>;
```

Defined in: [packages/util/src/guards/is-truthy.ts:25](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util/src/guards/is-truthy.ts#L25)

Detects whether `value` is [truthy](https://mdn.io/Glossary/Truthy): whether
an `if` would take it as true. What cannot be is left out of the type.

Where this is `false`, do not go by the type: an empty string and a zero are
refused, and TypeScript takes all of `string` and `number` out there.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> `T` |

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `T` | The value to identify. |

## Returns

value is Exclude\<T, false \| "" \| 0 \| 0n \| null \| undefined\>

`true` if `value` is truthy; else, `false`.

## Since

3.0.0

## Example

```ts
import { isTruthy } from '@openinf/util';

const names = ['ada', '', null].filter(isTruthy);

names; // ↪ ['ada']

isTruthy([]); // ↪ true
```
