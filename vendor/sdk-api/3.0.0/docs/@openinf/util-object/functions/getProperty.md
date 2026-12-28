[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / getProperty

# Function: getProperty()

```ts
function getProperty<P extends PropertyKey, T>(
  obj: Record<P, T>,
  key: P,
): T | undefined;
```

Defined in: [packages/util-object/src/helpers/get-property.ts:25](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-object/src/helpers/get-property.ts#L25)

Gets the value of an owned property of an object.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-p"></a> <code class="sdk-type">P extends PropertyKey</code> |
| <a id="type-parameter-t"></a> `T` |

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `obj` | <code class="sdk-type">Record\<P, T\></code> | An object. |
| `key` | `P` | A property key name. |

## Returns

<code class="sdk-type">T \| undefined</code>

The value of an owned property in an object.

## Since

3.0.0

## Example

```ts
import { getProperty } from '@openinf/util-object';

const config: Record<string, string> = { mode: 'strict' };

getProperty(config, 'mode'); // ↪ 'strict'
getProperty(config, 'toString'); // ↪ undefined
```
