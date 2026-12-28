[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / isGeneratorObject

# Function: isGeneratorObject()

```ts
function isGeneratorObject(
  value: unknown,
): value is Generator<unknown, any, any>;
```

Defined in: [packages/util-types/src/guards/is-generator-object.ts:45](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-types/src/guards/is-generator-object.ts#L45)

Detects whether `value` is classified as a
[`Generator`](https://mdn.io/Global_Objects/Generator) object.
This is a tag-and-shape heuristic, not an internal-brand guarantee. It
avoids calling ordinary getters, but a carefully constructed object or
proxy can produce false positives, and a genuine one given another
`Symbol.toStringTag` is refused. Do not use it as a security boundary.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is Generator<unknown, any, any>`

`true` if `value` is a `Generator`; else, `false`.

## Since

2.0.0

## Example

```ts
import { isGeneratorObject } from '@openinf/util-types';

function* infinite() {
    let index = 0;

    while (true) {
        yield index++;
    }
}

const generator = infinite();

isGeneratorObject(generator); // ↪ true

isGeneratorObject(infinite); // ↪ false
```
