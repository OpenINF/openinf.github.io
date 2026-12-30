[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / getFunctionName

# Function: getFunctionName()

```ts
function getFunctionName(fn: AnyFunction): string;
```

Defined in: [packages/util-object/src/helpers/get-function-name.ts:31](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/helpers/get-function-name.ts#L31)

Gets a function's name: its `displayName`, else its `name`, else the name
in its source text, else an empty string.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `fn` | [`AnyFunction`](../type-aliases/AnyFunction.md) | The function to name. |

## Returns

`string`

The function's name, or `''` when none can be found.

## Since

3.0.0

## Example

```ts
import { getFunctionName } from '@openinf/util-object';

function parse() {}

getFunctionName(parse); // ↪ 'parse'
getFunctionName(Object.assign(() => {}, { displayName: 'Render' })); // ↪ 'Render'
```
