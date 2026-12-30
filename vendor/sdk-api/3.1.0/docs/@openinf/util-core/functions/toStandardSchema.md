[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-core](../README.md) / toStandardSchema

# Function: toStandardSchema()

## Call Signature

```ts
function toStandardSchema<T>(guard: Guard<T>): StandardSchema<T>;
```

Defined in: [packages/util-core/src/helpers/to-standard-schema.ts:102](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-core/src/helpers/to-standard-schema.ts#L102)

Makes a schema from a guard, for a library that takes any
[Standard Schema](https://standardschema.dev): a form, a router, an API
framework, or a toolkit that lets a language model call your code. The last one
also asks the schema for a JSON Schema, which comes from the `jsonSchema` of
each guard.

A value that fails is reported with what the guard expects. One made with
[hasInterface](hasInterface.md), [isArrayOf](isArrayOf.md), [isRecordOf](isRecordOf.md),
[isTupleOf](isTupleOf.md), [and](and.md) or [optional](optional.md) is reported part by part,
with the path to each. The message does not repeat the value, which may be
private.

### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> `T` |

### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `guard` | <code class="sdk-type">[Guard](../type-aliases/Guard.md)\<T\></code> | The guard. |

### Returns

<code class="sdk-type">[StandardSchema](../interfaces/StandardSchema.md)\<T\></code>

The schema.

### Since

3.0.0

### Example

```ts
import {
  hasInterface,
  isNumber,
  isString,
  toStandardSchema,
} from '@openinf/util-core';

const isUser = hasInterface<{ name: string; age: number }>('User', {
  name: isString,
  age: isNumber,
});

const result = toStandardSchema(isUser)['~standard'].validate({
  name: 'Ada',
  age: '36',
});

result.issues; // ↪ [{ message: 'Expected value to be a number', path: ['age'] }]
```

## Call Signature

```ts
function toStandardSchema(guard: Validator): StandardSchema<unknown>;
```

Defined in: [packages/util-core/src/helpers/to-standard-schema.ts:103](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-core/src/helpers/to-standard-schema.ts#L103)

Makes a schema from a guard, for a library that takes any
[Standard Schema](https://standardschema.dev): a form, a router, an API
framework, or a toolkit that lets a language model call your code. The last one
also asks the schema for a JSON Schema, which comes from the `jsonSchema` of
each guard.

A value that fails is reported with what the guard expects. One made with
[hasInterface](hasInterface.md), [isArrayOf](isArrayOf.md), [isRecordOf](isRecordOf.md),
[isTupleOf](isTupleOf.md), [and](and.md) or [optional](optional.md) is reported part by part,
with the path to each. The message does not repeat the value, which may be
private.

### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `guard` | [`Validator`](../type-aliases/Validator.md) | The guard. |

### Returns

<code class="sdk-type">[StandardSchema](../interfaces/StandardSchema.md)\<unknown\></code>

The schema.

### Since

3.0.0

### Example

```ts
import {
  hasInterface,
  isNumber,
  isString,
  toStandardSchema,
} from '@openinf/util-core';

const isUser = hasInterface<{ name: string; age: number }>('User', {
  name: isString,
  age: isNumber,
});

const result = toStandardSchema(isUser)['~standard'].validate({
  name: 'Ada',
  age: '36',
});

result.issues; // ↪ [{ message: 'Expected value to be a number', path: ['age'] }]
```
