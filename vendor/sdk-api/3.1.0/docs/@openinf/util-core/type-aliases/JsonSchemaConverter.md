[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-core](../README.md) / JsonSchemaConverter

# Type Alias: JsonSchemaConverter

```ts
type JsonSchemaConverter = (options: object) => Record<string, unknown>;
```

Defined in: [packages/util-core/src/helpers/to-standard-schema.ts:30](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-core/src/helpers/to-standard-schema.ts#L30)

Gives the JSON Schema of the values that a schema accepts.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `options` | <code class="sdk-type">\{ target: string; \}</code> | The version of JSON Schema to use as `target`: `'draft-2020-12'` or `'draft-07'`. |
| `options.target` | `string` | - |

## Returns

<code class="sdk-type">Record\<string, unknown\></code>

The JSON Schema.

## Since

3.1.0

## Throws

When a guard has no `jsonSchema`.

## Throws

When there is no such version.
