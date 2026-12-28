[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/assert](../README.md) / isMatch

# Function: isMatch()

```ts
function isMatch<T extends string = MatchingString>(pattern: RegExp): Guard<T>;
```

Defined in: [packages/assert/src/guards/is-match.ts:37](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/assert/src/guards/is-match.ts#L37)

Creates a guard that tests if a string value matches `pattern`.

A failed check can still be a string, so the guard refines to
[MatchingString](../type-aliases/MatchingString.md) rather than excluding all strings. The compiler cannot
read a pattern, so that type is the same for every one. Where a value has to
pass two of these guards, or the match means something the type should say,
name a type of your own: `isMatch<SemVer>(/^\d+\.\d+\.\d+$/)`.

## Type Parameters

| Type Parameter | Default type | Description |
| ------ | ------ | ------ |
| <a id="type-parameter-t"></a> <code class="sdk-type">T extends string</code> | [`MatchingString`](../type-aliases/MatchingString.md) | The type a matching string is refined to. |

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `pattern` | `RegExp` | The pattern to test against. |

## Returns

<code class="sdk-type">[Guard](../../util/type-aliases/Guard.md)\<T\></code>

The guard.

## Since

3.0.0

## Example

```ts
import { isMatch } from '@openinf/assert';

const isMatchFoo = isMatch(/^foo/);

isMatchFoo('foobar'); // ↪ true

isMatchFoo('barfoo'); // ↪ false
```
