[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-core](../README.md) / StandardSchema

# Interface: StandardSchema\<T\>

Defined in: [packages/util-core/src/helpers/to-standard-schema.ts:44](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-core/src/helpers/to-standard-schema.ts#L44)

A schema as the [Standard Schema](https://standardschema.dev) interface
describes it, which form, router and API libraries accept. It always answers at
once, never with a promise. It is also a
[Standard JSON Schema](https://standardschema.dev/json-schema), which
libraries ask for that tell others what they accept, such as a language model.

## Since

3.0.0

## Type Parameters

| Type Parameter | Description |
| ------ | ------ |
| <a id="type-parameter-t"></a> `T` | The type of the values it accepts. |

## Properties

### ~standard

```ts
readonly '~standard': object;
```

Defined in: [packages/util-core/src/helpers/to-standard-schema.ts:46](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-core/src/helpers/to-standard-schema.ts#L46)

What the interface asks for, under the name it gives.

#### jsonSchema

```ts
readonly jsonSchema: object;
```

Gives a JSON Schema: the same one for both, since nothing is converted.

##### jsonSchema.input

```ts
readonly input: JsonSchemaConverter;
```

##### jsonSchema.output

```ts
readonly output: JsonSchemaConverter;
```

#### types?

```ts
readonly types?: object;
```

Holds the type for the compiler. There is no such property.

##### types.input

```ts
readonly input: T;
```

##### types.output

```ts
readonly output: T;
```

#### validate

```ts
readonly validate: (value: unknown) => 
  | {
  issues?: undefined;
  value: T;
}
  | {
  issues: readonly StandardIssue[];
};
```

##### Parameters

| Parameter | Type |
| ------ | ------ |
| `value` | `unknown` |

##### Returns

<code class="sdk-type">\| \{
issues?: undefined;
value: T;
\}
\| \{
issues: readonly [StandardIssue](StandardIssue.md)[];
\}</code>

#### vendor

```ts
readonly vendor: string;
```

#### version

```ts
readonly version: 1;
```
