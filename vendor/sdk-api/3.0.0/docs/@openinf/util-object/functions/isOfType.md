[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / isOfType

# Function: isOfType()

```ts
function isOfType<T extends keyof TypeOfNameMap>(
  type: T,
): Guard<TypeOfNameMap[T]>;
```

Defined in: [packages/util-object/src/types.ts:506](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-object/src/types.ts#L506)

Creates a guard that tests whether `typeof value` is `type`.

`'null'` is not accepted, because no value has it as its `typeof`: `typeof
null` is `'object'`, a quirk the specification keeps for compatibility. Use
`isNull` for `null`.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> <code class="sdk-type">T extends keyof TypeOfNameMap</code> |

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `type` | `T` | The `typeof` result to test for. |

## Returns

<code class="sdk-type">[Guard](../../util/type-aliases/Guard.md)\<TypeOfNameMap\[T\]\></code>

A guard for values of that type.

## Since

3.0.0

## Example

```ts
import { isOfType } from '@openinf/util-object';

const isBigInt = isOfType('bigint');

isBigInt(10n); // ↪ true
isBigInt(10); // ↪ false
```
