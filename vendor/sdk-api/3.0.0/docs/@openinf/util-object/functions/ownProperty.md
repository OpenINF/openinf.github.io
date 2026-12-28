[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / ownProperty

# Function: ownProperty()

```ts
function ownProperty<P extends PropertyKey, T>(
  map: Record<P, T>,
  key: P,
): T | undefined;
```

Defined in: [packages/util-object/src/helpers/own-property.ts:24](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-object/src/helpers/own-property.ts#L24)

Gets `map[key]` if `key` is an own property of `map`.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-p"></a> <code class="sdk-type">P extends PropertyKey</code> |
| <a id="type-parameter-t"></a> `T` |

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `map` | <code class="sdk-type">Record\<P, T\></code> | A map-like. |
| `key` | `P` | A property key. |

## Returns

<code class="sdk-type">T \| undefined</code>

`map[key]` if `key` is an own property of `map` (is not
inherited); otherwise, `undefined`.

## Since

1.0.0

## Example

```ts
import { ownProperty } from '@openinf/util-object';

const headers: Record<string, string> = { accept: 'text/html' };

ownProperty(headers, 'accept'); // ↪ 'text/html'
ownProperty(headers, 'constructor'); // ↪ undefined
```
