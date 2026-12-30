[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-string](../README.md) / isStringNotContaining

# Function: isStringNotContaining()

```ts
function isStringNotContaining<S extends string>(
  substring: S,
): Guard<StringNotContaining<S>>;
```

Defined in: [packages/util-string/src/guards/is-string-not-containing.ts:44](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-string/src/guards/is-string-not-containing.ts#L44)

Creates a guard that tests if a string value does not contain `substring`.

A failed check can still be a string, so the guard refines to
[StringNotContaining](../type-aliases/StringNotContaining.md) rather than excluding all strings.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-s"></a> <code class="sdk-type">S extends string</code> |

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `substring` | `S` | The substring to search for. |

## Returns

<code class="sdk-type">[Guard](../../util/type-aliases/Guard.md)\<[StringNotContaining](../type-aliases/StringNotContaining.md)\<S\>\></code>

The guard.

## Since

3.0.0

## Example

```ts
import { isStringNotContaining } from '@openinf/util-string';

const isStringNotContainingFoo = isStringNotContaining('foo');

isStringNotContainingFoo('barbaz'); // ↪ true

isStringNotContainingFoo('foobar'); // ↪ false
```
