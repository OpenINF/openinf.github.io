[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / getProperty

# Function: getProperty()

## Call Signature

```ts
function getProperty<T extends object, K extends string | number | symbol>(
  obj: T,
  key: K,
): T[K] | undefined;
```

Defined in: [packages/util-object/src/helpers/get-property.ts:25](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/helpers/get-property.ts#L25)

Gets the value of an owned property of an object.

### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> <code class="sdk-type">T extends object</code> |
| <a id="type-parameter-k"></a> <code class="sdk-type">K extends string \| number \| symbol</code> |

### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `obj` | `T` | An object. |
| `key` | `K` | A property key name. |

### Returns

<code class="sdk-type">T\[K\] \| undefined</code>

The value of an owned property in an object.

### Since

3.0.0

### Example

```ts
import { getProperty } from '@openinf/util-object';

const config: Record<string, string> = { mode: 'strict' };

getProperty(config, 'mode'); // ↪ 'strict'
getProperty(config, 'toString'); // ↪ undefined
```

## Call Signature

```ts
function getProperty<P extends PropertyKey, T>(
  obj: Record<P, T>,
  key: P,
): T | undefined;
```

Defined in: [packages/util-object/src/helpers/get-property.ts:29](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/helpers/get-property.ts#L29)

Gets the value of an owned property of an object.

### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-p"></a> <code class="sdk-type">P extends PropertyKey</code> |
| <a id="type-parameter-t-1"></a> `T` |

### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `obj` | <code class="sdk-type">Record\<P, T\></code> | An object. |
| `key` | `P` | A property key name. |

### Returns

<code class="sdk-type">T \| undefined</code>

The value of an owned property in an object.

### Since

3.0.0

### Example

```ts
import { getProperty } from '@openinf/util-object';

const config: Record<string, string> = { mode: 'strict' };

getProperty(config, 'mode'); // ↪ 'strict'
getProperty(config, 'toString'); // ↪ undefined
```
