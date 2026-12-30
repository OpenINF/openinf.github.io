[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / omit

# Function: omit()

## Call Signature

```ts
function omit<T extends object, K extends string | number | symbol>(
  obj: T,
  props: readonly K[],
): string extends K
  ? AnyOmitted<Copied<T>>
  : number extends K
    ? AnyOmitted<Copied<T>>
    : Omit<T, NeverCopied | K>;
```

Defined in: [packages/util-object/src/helpers/omit.ts:50](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/helpers/omit.ts#L50)

Creates an object with the given properties removed. Only own enumerable
string-keyed properties are kept; symbol keys and the keys `__proto__`,
`constructor` and `prototype` are always left out. So are the methods an
instance gets from its class, which the result's type cannot tell apart from
its own properties.

### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> <code class="sdk-type">T extends object</code> |
| <a id="type-parameter-k"></a> <code class="sdk-type">K extends string \| number \| symbol</code> |

### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `obj` | `T` | An object to remove properties from. |
| `props` | readonly `K`[] | A list of properties to remove from the Object. |

### Returns

<code class="sdk-type">string extends K ? AnyOmitted\<Copied\<T\>\> : number extends K ? AnyOmitted\<Copied\<T\>\> : Omit\<T, NeverCopied \| K\></code>

An object with the given properties removed.

### Since

1.0.0

### Example

```ts
import { omit } from '@openinf/util-object';

const user = { name: 'Ada', password: 'hunter2' };
const shown = omit(user, ['password']); // typed without `password`

shown.name; // ↪ 'Ada'
Object.keys(shown); // ↪ ['name']
```

## Call Signature

```ts
function omit<T extends object>(
  obj: T,
  props: readonly PropertyKey[],
): Partial<Copied<T>>;
```

Defined in: [packages/util-object/src/helpers/omit.ts:65](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/helpers/omit.ts#L65)

Creates an object without the given properties, which are not known to be
keys of it, so any of its own may be missing from the result.

### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t-1"></a> <code class="sdk-type">T extends object</code> |

### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `obj` | `T` | An object to remove properties from. |
| `props` | readonly `PropertyKey`[] | A list of properties to remove from the Object. |

### Returns

<code class="sdk-type">Partial\<Copied\<T\>\></code>

An object with the given properties removed.
