[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/assert](../README.md) / assertUnreachable

# Function: assertUnreachable()

```ts
function assertUnreachable(msg?: string): never;
```

Defined in: [packages/assert/src/assertions/assert-unreachable.ts:35](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/assert/src/assertions/assert-unreachable.ts#L35)

Asserts that the given call is never reached. Will always throw if called.
Useful for ending branches that TypeScript can't prove are unreachable.

## Parameters

| Parameter | Type | Default value | Description |
| ------ | ------ | ------ | ------ |
| `msg?` | `string` | `'Statement should not be reachable'` | The message to throw. |

## Returns

`never`

## Since

3.0.0

## Throws

always.

## Example

```ts
import { assertUnreachable } from '@openinf/assert';

type Shape = { kind: 'circle'; r: number } | { kind: 'square'; side: number };

function area(shape: Shape): number {
  switch (shape.kind) {
    case 'circle':
      return Math.PI * shape.r ** 2;
    case 'square':
      return shape.side ** 2;
    default:
      return assertUnreachable(`Unknown shape ${String(shape)}`);
  }
}

area({ kind: 'square', side: 3 }); // ↪ 9
```
