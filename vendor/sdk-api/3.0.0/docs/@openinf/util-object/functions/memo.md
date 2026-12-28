[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / memo

# Function: memo()

```ts
function memo<T, P extends string | number | symbol>(
  obj: T,
  prop: P,
  factory: (arg0: T, arg1: P) => T[P],
): T[P];
```

Defined in: [packages/util-object/src/helpers/memo.ts:32](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-object/src/helpers/memo.ts#L32)

Takes an object, a property name, and a factory function. If the value of
the property is undefined, it generates a value with the factory function,
updates the object originally passed, and returns the value that was returned
by the factory function.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> `T` |
| <a id="type-parameter-p"></a> <code class="sdk-type">P extends string \| number \| symbol</code> |

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `obj` | `T` | The object to read from and, if necessary, write to. |
| `prop` | `P` | The property name to look up. |
| `factory` | <code class="sdk-type">(arg0: T, arg1: P) => T\[P\]</code> | The function used to generate a value if `obj[prop]` is undefined. |

## Returns

<code class="sdk-type">T\[P\]</code>

The existing or newly generated value of `obj[prop]`.

## Since

1.0.0

## Example

```ts
import { memo } from '@openinf/util-object';

const cache: { total?: number } = {};
let runs = 0;
const compute = () => {
  runs += 1;
  return 42;
};

memo(cache, 'total', compute); // ↪ 42
memo(cache, 'total', compute); // ↪ 42
runs; // ↪ 1
```
