[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / Object

# Interface: Object

Defined in: [packages/util-object/src/types.ts:225](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-object/src/types.ts#L225)

The members every object inherits from `Object.prototype`.

## Since

2.0.0

## Properties

### constructor

```ts
constructor: AnyFunction;
```

Defined in: [packages/util-object/src/types.ts:227](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-object/src/types.ts#L227)

The initial value of Object.prototype.constructor is the standard built-in Object constructor.

## Methods

### hasOwnProperty()

```ts
hasOwnProperty(v: PropertyKey): boolean;
```

Defined in: [packages/util-object/src/types.ts:242](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-object/src/types.ts#L242)

Determines whether an object has a property with the specified name.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | `PropertyKey` | A property name. |

#### Returns

`boolean`

***

### isPrototypeOf()

```ts
isPrototypeOf(v: AnyObject): boolean;
```

Defined in: [packages/util-object/src/types.ts:248](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-object/src/types.ts#L248)

Determines whether an object exists in another object's prototype chain.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | [`AnyObject`](../type-aliases/AnyObject.md) | Another object whose prototype chain is to be checked. |

#### Returns

`boolean`

***

### propertyIsEnumerable()

```ts
propertyIsEnumerable(v: PropertyKey): boolean;
```

Defined in: [packages/util-object/src/types.ts:254](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-object/src/types.ts#L254)

Determines whether a specified property is enumerable.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v` | `PropertyKey` | A property name. |

#### Returns

`boolean`

***

### toLocaleString()

```ts
toLocaleString(): string;
```

Defined in: [packages/util-object/src/types.ts:233](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-object/src/types.ts#L233)

Returns a string representation of an object, using the current locale.

#### Returns

`string`

***

### toString()

```ts
toString(): string;
```

Defined in: [packages/util-object/src/types.ts:230](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-object/src/types.ts#L230)

Returns a string representation of an object.

#### Returns

`string`

***

### valueOf()

```ts
valueOf(): AnyObject;
```

Defined in: [packages/util-object/src/types.ts:236](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-object/src/types.ts#L236)

Returns the primitive value of the specified object.

#### Returns

[`AnyObject`](../type-aliases/AnyObject.md)
