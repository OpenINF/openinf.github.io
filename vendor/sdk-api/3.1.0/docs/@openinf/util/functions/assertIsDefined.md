[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util](../README.md) / assertIsDefined

# Function: assertIsDefined()

```ts
function assertIsDefined<T>(val: T): asserts val is NonNullable<T>;
```

Defined in: [packages/util/src/assertions/assert-is-defined.ts:21](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util/src/assertions/assert-is-defined.ts#L21)

Asserts that `val` is neither `undefined` nor `null`.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> `T` |

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `val` | `T` | The value to assert is defined. |

## Returns

`asserts val is NonNullable<T>`

## Since

3.0.0

## Throws

if `val` is `undefined` or `null`.

## Example

```ts
import { assertIsDefined } from '@openinf/util';

const found = [1, 2, 3].find((n) => n > 1);
assertIsDefined(found);
found.toFixed(1); // ↪ '2.0', with `found` narrowed to `number`
```
