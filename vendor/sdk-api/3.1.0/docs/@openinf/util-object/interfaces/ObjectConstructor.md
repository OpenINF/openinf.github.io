[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / ObjectConstructor

# Interface: ObjectConstructor()

Defined in: [packages/util-object/src/types.ts:94](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/types.ts#L94)

The type of the global `Object` constructor and its static methods.

## Since

3.0.0

## Call Signature

```ts
ObjectConstructor(): any;
```

Defined in: [packages/util-object/src/types.ts:95](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/types.ts#L95)

The type of the global `Object` constructor and its static methods.

### Returns

`any`

### Since

3.0.0

## Call Signature

```ts
ObjectConstructor(value: any): any;
```

Defined in: [packages/util-object/src/types.ts:96](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/types.ts#L96)

The type of the global `Object` constructor and its static methods.

### Parameters

| Parameter | Type |
| ------ | ------ |
| `value` | `any` |

### Returns

`any`

### Since

3.0.0

## Constructors

### Constructor

```ts
new ObjectConstructor(value?: any): AnyObject;
```

Defined in: [packages/util-object/src/types.ts:101](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/types.ts#L101)

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `value?` | `any` |

#### Returns

[`AnyObject`](../type-aliases/AnyObject.md)

## Properties

### prototype

```ts
readonly prototype: AnyObject;
```

Defined in: [packages/util-object/src/types.ts:99](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/types.ts#L99)

A reference to the prototype for a class of objects.

## Methods

### create()

#### Call Signature

```ts
create(o: AnyObject | null): any;
```

Defined in: [packages/util-object/src/types.ts:131](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/types.ts#L131)

Creates an object that has the specified prototype or that has null prototype.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `o` | <code class="sdk-type">[AnyObject](../type-aliases/AnyObject.md) \| null</code> | Object to use as a prototype. May be null. |

##### Returns

`any`

#### Call Signature

```ts
create(
  o: AnyObject | null,
  properties: PropertyDescriptorMap & ThisType<any>,
): any;
```

Defined in: [packages/util-object/src/types.ts:138](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/types.ts#L138)

Creates an object that has the specified prototype, and that optionally contains specified properties.

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `o` | <code class="sdk-type">[AnyObject](../type-aliases/AnyObject.md) \| null</code> | Object to use as a prototype. May be null |
| `properties` | <code class="sdk-type">[PropertyDescriptorMap](PropertyDescriptorMap.md) & ThisType\<any\></code> | JavaScript object that contains one or more property descriptors. |

##### Returns

`any`

***

### defineProperties()

```ts
defineProperties(
  o: any,
  properties: PropertyDescriptorMap & ThisType<any>,
): any;
```

Defined in: [packages/util-object/src/types.ts:160](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/types.ts#L160)

Adds one or more properties to an object, and/or modifies attributes of existing properties.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `o` | `any` | Object on which to add or modify the properties. This can be a native JavaScript object or a DOM object. |
| `properties` | <code class="sdk-type">[PropertyDescriptorMap](PropertyDescriptorMap.md) & ThisType\<any\></code> | JavaScript object that contains one or more descriptor objects. Each descriptor object describes a data property or an accessor property. |

#### Returns

`any`

***

### defineProperty()

```ts
defineProperty(
  o: any,
  p: PropertyKey,
  attributes: PropertyDescriptor & ThisType<any>,
): any;
```

Defined in: [packages/util-object/src/types.ts:149](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/types.ts#L149)

Adds a property to an object, or modifies attributes of an existing property.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `o` | `any` | Object on which to add or modify the property. This can be a native JavaScript object (that is, a user-defined object or a built in object) or a DOM object. |
| `p` | `PropertyKey` | The property name. |
| `attributes` | <code class="sdk-type">[PropertyDescriptor](PropertyDescriptor.md) & ThisType\<any\></code> | Descriptor for the property. It can be for a data property or an accessor property. |

#### Returns

`any`

***

### freeze()

#### Call Signature

```ts
freeze<T>(a: T[]): readonly T[];
```

Defined in: [packages/util-object/src/types.ts:175](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/types.ts#L175)

Prevents the modification of existing property attributes and values, and prevents the addition of new properties.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> `T` |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `a` | `T`[] | Array on which to lock the attributes. |

##### Returns

readonly `T`[]

#### Call Signature

```ts
freeze<T extends AnyFunction>(f: T): T;
```

Defined in: [packages/util-object/src/types.ts:181](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/types.ts#L181)

Prevents the modification of existing property attributes and values, and prevents the addition of new properties.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t-1"></a> <code class="sdk-type">T extends [AnyFunction](../type-aliases/AnyFunction.md)</code> |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `f` | `T` | Function on which to lock the attributes. |

##### Returns

`T`

#### Call Signature

```ts
freeze<T>(o: T): Readonly<T>;
```

Defined in: [packages/util-object/src/types.ts:187](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/types.ts#L187)

Prevents the modification of existing property attributes and values, and prevents the addition of new properties.

##### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t-2"></a> `T` |

##### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `o` | `T` | Object on which to lock the attributes. |

##### Returns

<code class="sdk-type">Readonly\<T\></code>

***

### getOwnPropertyDescriptor()

```ts
getOwnPropertyDescriptor(
  o: any,
  p: PropertyKey,
): PropertyDescriptor | undefined;
```

Defined in: [packages/util-object/src/types.ts:115](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/types.ts#L115)

Gets the own property descriptor of the specified object.
An own property descriptor is one that is defined directly on the object and is not inherited from the object's prototype.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `o` | `any` | Object that contains the property. |
| `p` | `PropertyKey` | Name of the property. |

#### Returns

<code class="sdk-type">[PropertyDescriptor](PropertyDescriptor.md) \| undefined</code>

***

### getOwnPropertyNames()

```ts
getOwnPropertyNames(o: any): string[];
```

Defined in: [packages/util-object/src/types.ts:125](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/types.ts#L125)

Returns the names of the own properties of an object. The own properties of an object are those that are defined directly
on that object, and are not inherited from the object's prototype. The properties of an object include both fields (objects) and functions.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `o` | `any` | Object that contains the own properties. |

#### Returns

`string`[]

***

### getPrototypeOf()

```ts
getPrototypeOf(o: any): any;
```

Defined in: [packages/util-object/src/types.ts:107](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/types.ts#L107)

Returns the prototype of an object.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `o` | `any` | The object that references the prototype. |

#### Returns

`any`

***

### isExtensible()

```ts
isExtensible(o: any): boolean;
```

Defined in: [packages/util-object/src/types.ts:211](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/types.ts#L211)

Returns a value that indicates whether new properties can be added to an object.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `o` | `any` | Object to test. |

#### Returns

`boolean`

***

### isFrozen()

```ts
isFrozen(o: any): boolean;
```

Defined in: [packages/util-object/src/types.ts:205](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/types.ts#L205)

Returns true if existing property attributes and values cannot be modified in an object, and new properties cannot be added to the object.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `o` | `any` | Object to test. |

#### Returns

`boolean`

***

### isSealed()

```ts
isSealed(o: any): boolean;
```

Defined in: [packages/util-object/src/types.ts:199](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/types.ts#L199)

Returns true if existing property attributes cannot be modified in an object and new properties cannot be added to the object.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `o` | `any` | Object to test. |

#### Returns

`boolean`

***

### keys()

```ts
keys(o: AnyObject): string[];
```

Defined in: [packages/util-object/src/types.ts:217](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/types.ts#L217)

Returns the names of the enumerable string properties and methods of an object.

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `o` | [`AnyObject`](../type-aliases/AnyObject.md) | Object that contains the properties and methods. This can be an object that you created or an existing Document Object Model (DOM) object. |

#### Returns

`string`[]

***

### preventExtensions()

```ts
preventExtensions<T>(o: T): T;
```

Defined in: [packages/util-object/src/types.ts:193](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/types.ts#L193)

Prevents the addition of new properties to an object.

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t-3"></a> `T` |

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `o` | `T` | Object to make non-extensible. |

#### Returns

`T`

***

### seal()

```ts
seal<T>(o: T): T;
```

Defined in: [packages/util-object/src/types.ts:169](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/types.ts#L169)

Prevents the modification of attributes of existing properties, and prevents the addition of new properties.

#### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t-4"></a> `T` |

#### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `o` | `T` | Object on which to lock the attributes. |

#### Returns

`T`
