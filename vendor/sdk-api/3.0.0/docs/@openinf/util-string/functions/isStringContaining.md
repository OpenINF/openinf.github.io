[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-string](../README.md) / isStringContaining

# Function: isStringContaining()

```ts
function isStringContaining<S extends string>(
  substring: S,
): Guard<StringContaining<S>>;
```

Defined in: [packages/util-string/src/guards/is-string-containing.ts:39](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-string/src/guards/is-string-containing.ts#L39)

Creates a guard that tests if a string value contains `substring`.

A failed check can still be a string, so the guard refines to
[StringContaining](../type-aliases/StringContaining.md) rather than excluding all strings.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-s"></a> <code class="sdk-type">S extends string</code> |

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `substring` | `S` | The substring to search for. |

## Returns

<code class="sdk-type">[Guard](../../util/type-aliases/Guard.md)\<[StringContaining](../type-aliases/StringContaining.md)\<S\>\></code>

The guard.

## Since

3.0.0

## Example

```ts
import { isStringContaining } from '@openinf/util-string';

const isStringContainingFoo = isStringContaining('foo');

isStringContainingFoo('foobar'); // ↪ true

isStringContainingFoo('barbaz'); // ↪ false
```
