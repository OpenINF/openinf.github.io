[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / PropertyDescriptor

# Interface: PropertyDescriptor

Defined in: [packages/util-object/src/types.ts:48](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/types.ts#L48)

The attributes of a property, as `Object.getOwnPropertyDescriptor`
returns them and `Object.defineProperty` accepts them.

## Since

3.0.0

## Extended by

- [`AccessorDescriptor`](AccessorDescriptor.md)
- [`DataDescriptor`](DataDescriptor.md)

## Properties

### configurable?

```ts
configurable?: boolean;
```

Defined in: [packages/util-object/src/types.ts:49](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/types.ts#L49)

***

### enumerable?

```ts
enumerable?: boolean;
```

Defined in: [packages/util-object/src/types.ts:50](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/types.ts#L50)

***

### value?

```ts
value?: any;
```

Defined in: [packages/util-object/src/types.ts:51](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/types.ts#L51)

***

### writable?

```ts
writable?: boolean;
```

Defined in: [packages/util-object/src/types.ts:52](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/types.ts#L52)

## Methods

### get()?

```ts
get?(): any;
```

Defined in: [packages/util-object/src/types.ts:53](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/types.ts#L53)

#### Returns

`any`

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
