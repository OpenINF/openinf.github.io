[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / deepMerge

# Function: deepMerge()

```ts
function deepMerge<T extends object, U extends object>(
  target: T,
  source: U,
  depth?: number,
): T & U;
```

Defined in: [packages/util-object/src/helpers/deep-merge.ts:320](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-object/src/helpers/deep-merge.ts#L320)

Deep merges source into target.

Only nested plain objects are merged. Anything else on the source (a
primitive, an array, a function, a `Date`, a `Map`, a class instance)
replaces whatever the target holds at that key, and is assigned as it stands
rather than copied, so the target and the source share it afterwards. A
plain object is shared the same way wherever the target holds nothing at
that key to merge it into, such as a key it lacks. Any object but an array
will do for that: into a `Date` or a class instance on the target, a plain
object is merged like into any other. The keys `__proto__`,
`constructor` and `prototype` are skipped, since writing them could reach a
prototype, and symbol keys are not copied.

The result is typed as both objects at once. Where the source's value replaces
one of another kind, as an array replaces a plain object, only the source's half of
the type is true.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> <code class="sdk-type">T extends object</code> |
| <a id="type-parameter-u"></a> <code class="sdk-type">U extends object</code> |

## Parameters

| Parameter | Type | Default value | Description |
| ------ | ------ | ------ | ------ |
| `target` | `T` | - | The object to merge properties into. |
| `source` | `U` | - | The object to merge properties from. |
| `depth?` | `number` | `10` | The maximum merge depth. If exceeded, properties are assigned without recursively merging them. |

## Returns

<code class="sdk-type">T & U</code>

The modified `target` object.

## Since

1.0.0

## Throws

If the merge, descending into plain objects the target also
has, reaches a source object it is already inside. This is not a general
cycle check: a cycle the merge does not descend into is assigned as it
stands, and one the target and source already share is left alone.

## Example

```ts
import { deepMerge } from '@openinf/util-object';

const target = { db: { host: 'localhost', port: 5432 } };
const merged = deepMerge(target, { db: { port: 6543, tls: true } });

merged === target; // ↪ true
merged.db.host; // ↪ 'localhost'
merged.db.port; // ↪ 6543
merged.db.tls; // ↪ true
```
