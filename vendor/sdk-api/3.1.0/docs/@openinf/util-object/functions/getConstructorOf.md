[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / getConstructorOf

# Function: getConstructorOf()

```ts
function getConstructorOf(obj: unknown): AnyFunction | null;
```

Defined in: [packages/util-object/src/helpers/get-constructor-of.ts:23](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/helpers/get-constructor-of.ts#L23)

Walks up `obj`'s prototype chain and returns the first named constructor
function found.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `obj` | `unknown` | The object to inspect. |

## Returns

<code class="sdk-type">[AnyFunction](../type-aliases/AnyFunction.md) \| null</code>

The constructor function, or `null` if none was found.

## Since

3.0.0

## Example

```ts
import { getConstructorOf } from '@openinf/util-object';

class Point {}

getConstructorOf(new Point())?.name; // ↪ 'Point'
getConstructorOf(Object.create(null)); // ↪ null
```
