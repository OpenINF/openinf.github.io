[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / ownProperty

# Function: ownProperty()

## Call Signature

```ts
function ownProperty<T extends object, K extends string | number | symbol>(
  map: T,
  key: K,
): T[K] | undefined;
```

Defined in: [packages/util-object/src/helpers/own-property.ts:24](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/helpers/own-property.ts#L24)

Gets `map[key]` if `key` is an own property of `map`.

### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> <code class="sdk-type">T extends object</code> |
| <a id="type-parameter-k"></a> <code class="sdk-type">K extends string \| number \| symbol</code> |

### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `map` | `T` | A map-like. |
| `key` | `K` | A property key. |

### Returns

<code class="sdk-type">T\[K\] \| undefined</code>

`map[key]` if `key` is an own property of `map` (is not
inherited); otherwise, `undefined`.

### Since

1.0.0

### Example

```ts
import { ownProperty } from '@openinf/util-object';

const headers: Record<string, string> = { accept: 'text/html' };

ownProperty(headers, 'accept'); // ↪ 'text/html'
ownProperty(headers, 'constructor'); // ↪ undefined
```

## Call Signature

```ts
function ownProperty<P extends PropertyKey, T>(
  map: Record<P, T>,
  key: P,
): T | undefined;
```

Defined in: [packages/util-object/src/helpers/own-property.ts:28](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/helpers/own-property.ts#L28)

Gets `map[key]` if `key` is an own property of `map`.

### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-p"></a> <code class="sdk-type">P extends PropertyKey</code> |
| <a id="type-parameter-t-1"></a> `T` |

### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `map` | <code class="sdk-type">Record\<P, T\></code> | A map-like. |
| `key` | `P` | A property key. |

### Returns

<code class="sdk-type">T \| undefined</code>

`map[key]` if `key` is an own property of `map` (is not
inherited); otherwise, `undefined`.

### Since

1.0.0

### Example

```ts
import { ownProperty } from '@openinf/util-object';

const headers: Record<string, string> = { accept: 'text/html' };

ownProperty(headers, 'accept'); // ↪ 'text/html'
ownProperty(headers, 'constructor'); // ↪ undefined
```
