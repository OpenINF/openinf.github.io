[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / createClassWrapper

# Function: createClassWrapper()

```ts
function createClassWrapper<T extends new (...args: any[]) => unknown>(
  type: T,
): T & ((...args: ConstructorParameters<T>) => InstanceType<T>);
```

Defined in: [packages/util-object/src/helpers/create-class-wrapper.ts:36](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-object/src/helpers/create-class-wrapper.ts#L36)

Wraps an ES6 class with a constructor function that can be called without
`new`.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> <code class="sdk-type">T extends new (...args: any[]) => unknown</code> |

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `type` | `T` | The class to wrap. |

## Returns

<code class="sdk-type">T & ((...args: ConstructorParameters\<T\>) => InstanceType\<T\>)</code>

The wrapper function, callable both with and without `new`.

## Since

3.0.0

## Example

```ts
import { createClassWrapper } from '@openinf/util-object';

class Point {
  x: number;

  constructor(x: number) {
    this.x = x;
  }
}

const makePoint = createClassWrapper(Point);

makePoint(1) instanceof Point; // ↪ true

makePoint(1) instanceof makePoint; // ↪ true
```
