[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-core](../README.md) / OptionalGuard

# Interface: OptionalGuard()\<T = `unknown`\>

Defined in: [packages/util-core/src/types.ts:110](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-core/src/types.ts#L110)

A guard for a property that may be left out, as [optional](../functions/optional.md) makes one.
It narrows to `T` or `undefined`, which is what reading such a property gives.

## Since

3.1.0

## Extends

- <code class="sdk-type">[Guard](../type-aliases/Guard.md)\<T \| undefined\></code>

## Type Parameters

| Type Parameter | Default type | Description |
| ------ | ------ | ------ |
| <a id="type-parameter-t"></a> `T` | `unknown` | The type of the property when it is there. |

```ts
OptionalGuard(value: unknown): value is T | undefined;
```

Defined in: [packages/util-core/src/types.ts:110](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-core/src/types.ts#L110)

A guard for a property that may be left out, as [optional](../functions/optional.md) makes one.
It narrows to `T` or `undefined`, which is what reading such a property gives.

## Parameters

| Parameter | Type |
| ------ | ------ |
| `value` | `unknown` |

## Returns

value is T \| undefined

## Since

3.1.0

## Properties

### expectation?

```ts
expectation?: string | (() => string);
```

Defined in: [packages/util-core/src/types.ts:51](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-core/src/types.ts#L51)

An expectation string to use for error messages in assertions.

#### Inherited from

`Guard.expectation`

***

### isOptional

```ts
readonly isOptional: true;
```

Defined in: [packages/util-core/src/types.ts:112](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-core/src/types.ts#L112)

Lets a guard for objects accept one without the property.

***

### jsonSchema?

```ts
jsonSchema?:
  | Readonly<Record<string, unknown>>
  | ((
      of: (validator: Validator, key?: PropertyKey) => JsonSchema,
      target: string,
    ) => JsonSchema);
```

Defined in: [packages/util-core/src/types.ts:75](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-core/src/types.ts#L75)

The JSON Schema of the values it accepts, for a library that asks for one.

A guard made from others has a function that makes it. That is called with
another function, which gives the JSON Schema of each of the others, and with
the version of JSON Schema that is asked for. What it gives becomes part of a
bigger one, so a `$ref` in it has to come from that other function.

#### Inherited from

`Guard.jsonSchema`
