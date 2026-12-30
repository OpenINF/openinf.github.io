[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-core](../README.md) / withDescription

# Function: withDescription()

```ts
function withDescription<TGuard extends Validator>(
  guard: TGuard,
  description: string,
): TGuard;
```

Defined in: [packages/util-core/src/helpers/with-description.ts:36](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-core/src/helpers/with-description.ts#L36)

Adds a description of the value to a guard. It ends up in the JSON Schema that
[toStandardSchema](toStandardSchema.md) makes, where a language model reads it to find out
how to fill in the input of a tool. What the guard accepts stays the same, and
so does what an error says.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-tguard"></a> <code class="sdk-type">TGuard extends [Validator](../type-aliases/Validator.md)</code> |

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `guard` | `TGuard` | The guard. |
| `description` | `string` | The description. |

## Returns

`TGuard`

A guard for the same values.

## Since

3.1.0

## Example

```ts
import {
  hasInterface,
  isString,
  toStandardSchema,
  withDescription,
} from '@openinf/util-core';

const isForecastQuery = hasInterface<{ city: string }>('ForecastQuery', {
  city: withDescription(isString, 'The city, in English'),
});

isForecastQuery({ city: 'Oslo' }); // ↪ true

toStandardSchema(isForecastQuery)['~standard'].jsonSchema.input({
  target: 'draft-2020-12',
})['properties']; // ↪ { city: { type: 'string', description: 'The city, in English' } }
```
