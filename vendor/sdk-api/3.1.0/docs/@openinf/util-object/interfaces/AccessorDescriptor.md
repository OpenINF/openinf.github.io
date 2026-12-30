[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / AccessorDescriptor

# Interface: AccessorDescriptor

Defined in: [packages/util-object/src/types.ts:63](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/types.ts#L63)

A [PropertyDescriptor](PropertyDescriptor.md) for a property that is read and written through
functions, as `isAccessorDescriptor` detects.

## Since

3.0.0

## Extends

- [`PropertyDescriptor`](PropertyDescriptor.md)

## Properties

### configurable?

```ts
configurable?: boolean;
```

Defined in: [packages/util-object/src/types.ts:49](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/types.ts#L49)

#### Inherited from

[`PropertyDescriptor`](PropertyDescriptor.md).[`configurable`](PropertyDescriptor.md#configurable)

***

### enumerable?

```ts
enumerable?: boolean;
```

Defined in: [packages/util-object/src/types.ts:50](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/types.ts#L50)

#### Inherited from

[`PropertyDescriptor`](PropertyDescriptor.md).[`enumerable`](PropertyDescriptor.md#enumerable)

***

### value?

```ts
value?: undefined;
```

Defined in: [packages/util-object/src/types.ts:64](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/types.ts#L64)

#### Overrides

[`PropertyDescriptor`](PropertyDescriptor.md).[`value`](PropertyDescriptor.md#value)

***

### writable?

```ts
writable?: undefined;
```

Defined in: [packages/util-object/src/types.ts:65](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/types.ts#L65)

#### Overrides

[`PropertyDescriptor`](PropertyDescriptor.md).[`writable`](PropertyDescriptor.md#writable)

## Methods

### get()?

```ts
get?(): any;
```

Defined in: [packages/util-object/src/types.ts:53](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/types.ts#L53)

#### Returns

`any`

#### Inherited from

[`PropertyDescriptor`](PropertyDescriptor.md).[`get`](PropertyDescriptor.md#get)

***

### set()?

```ts
set?(v: any): void;
```

Defined in: [packages/util-object/src/types.ts:54](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/types.ts#L54)

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `v` | `any` |

#### Returns

`void`

#### Inherited from

[`PropertyDescriptor`](PropertyDescriptor.md).[`set`](PropertyDescriptor.md#set)
