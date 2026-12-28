[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-core](../README.md) / StandardSchema

# Interface: StandardSchema\<T\>

Defined in: [packages/util-core/src/helpers/to-standard-schema.ts:28](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-core/src/helpers/to-standard-schema.ts#L28)

A schema as the [Standard Schema](https://standardschema.dev) interface
describes it, which form, router and API libraries accept. It always answers at
once, never with a promise.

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

Defined in: [packages/util-core/src/helpers/to-standard-schema.ts:30](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-core/src/helpers/to-standard-schema.ts#L30)

What the interface asks for, under the name it gives.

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
