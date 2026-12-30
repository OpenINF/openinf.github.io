[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util](../README.md) / validateArgCount

# Function: validateArgCount()

```ts
function validateArgCount(
  fnName: string,
  minCount: number,
  maxCount: number,
  argCount: number,
): void;
```

Defined in: [packages/util/src/validators/validate-arg-count.ts:39](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util/src/validators/validate-arg-count.ts#L39)

Asserts that a function was called with between `minCount` and `maxCount`
arguments.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `fnName` | `string` | The function's name, used in the error message. |
| `minCount` | `number` | The fewest arguments the function accepts. |
| `maxCount` | `number` | The most arguments the function accepts. |
| `argCount` | `number` | How many it was actually given. |

## Returns

`void`

## Since

3.0.0

## Throws

if `argCount` falls outside the range.

## Example

```ts
import { validateArgCount } from '@openinf/util';

function copy(...args: unknown[]): void {
  validateArgCount('copy', 2, 3, args.length);
}

copy('a.txt', 'b.txt'); // passes

try {
  copy('a.txt');
} catch (error) {
  (error as { code?: string }).code; // ↪ 'ERR_INVALID_ARGS_NUMBER'
}
```
