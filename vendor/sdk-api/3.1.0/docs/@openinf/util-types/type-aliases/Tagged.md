[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / Tagged

# Type Alias: Tagged\<TValue, TTag *extends* `string`\>

```ts
type Tagged<TValue, TTag extends string> = TValue & Tag<TTag>;
```

Defined in: [packages/util-core/src/types.ts:259](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-core/src/types.ts#L259)

Brands `TValue` with a unique tag, making it *nominally* distinct from
other types with the same shape.

TypeScript is structurally typed, so two aliases of the same underlying
type are freely interchangeable. That silently permits a whole class of
bug:
```ts
type UserId = string;
type PostId = string;

declare const userId: UserId;
const postId: PostId = userId; // compiles, but is a bug
```

Branding gives each one a distinct identity, so the compiler catches it:
```ts
import type { Tagged } from '@openinf/util-core';

type UserId = Tagged<string, '__UserId__'>;
type PostId = Tagged<string, '__PostId__'>;

declare const userId: UserId;
const postId: PostId = userId; // error: '__PostId__' is missing
```

### When to reach for this

Brand a type when the underlying type **cannot express the constraint you
care about**, and something must be checked or validated to establish it:

- Values that share a representation but not a meaning: `UserId` vs
  `PostId`, `Celsius` vs `Fahrenheit`, `Meters` vs `Feet`.
- Values carrying a proof obligation: `SanitizedHtml` vs a raw `string`,
  `AbsolutePath` vs any `string`, `ValidatedConfig` vs parsed input.
- Numeric refinements, which is how this package uses it internally:
  `number` cannot say "integer" or "positive", so `@openinf/util`'s
  `Integer` and friends brand it.

Because a branded value can only be produced by something that asserts the
tag, pair each brand with a guard or validator that mints it. Consumers
then cannot fabricate one by accident, which is the entire point.

### When not to

Do **not** brand a type that already describes exactly the set you mean.
A brand adds no information there, and actively gets in the way: a value
of the underlying type is no longer assignable to the branded one, so
ordinary values can't be passed to functions expecting it.

`string`, `number`, `boolean`, `symbol`, and `bigint` are already nominal
— nothing else is assignable to them, and no structural impostor is
possible. `Date`, `Error`, and other built-in object types are structural
in principle, but impersonating one means implementing its entire
interface, and a runtime guard rejects impostors anyway. So
`Tagged<string, '__String__'>` and `Tagged<Date, '__Date__'>` buy nothing
that `string` and `Date` don't already provide.

## Type Parameters

| Type Parameter | Description |
| ------ | ------ |
| <a id="type-parameter-tvalue"></a> `TValue` | The underlying runtime type. |
| <a id="type-parameter-ttag"></a> <code class="sdk-type">TTag extends string</code> | A unique string identifying the brand, by convention written as `'__Name__'`. |

## Since

3.0.0
