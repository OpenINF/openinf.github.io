[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-array](../README.md) / join

# Function: join()

```ts
function join(output: ArrayLike<unknown>, separator: string): string;
```

Defined in: [packages/util-array/src/helpers/join.ts:24](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-array/src/helpers/join.ts#L24)

Joins the elements of an array-like into a string, separated by
`separator`.

Each element is converted with `String`, so unlike `Array.prototype.join`,
which renders them as empty, `null` and `undefined` read as `'null'` and
`'undefined'`.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `output` | <code class="sdk-type">ArrayLike\<unknown\></code> | The elements to join. |
| `separator` | `string` | The separator to insert between elements. |

## Returns

`string`

The joined string.

## Since

3.0.0

## Example

```ts
import { join } from '@openinf/util-array';

join(['a', 'b', 'c'], ', '); // ↪ 'a, b, c'
join({ length: 2, 0: 'x', 1: 'y' }, '-'); // ↪ 'x-y'
```
