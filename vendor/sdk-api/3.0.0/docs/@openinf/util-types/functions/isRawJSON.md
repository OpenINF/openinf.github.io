[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-types](../README.md) / isRawJSON

# Function: isRawJSON()

```ts
function isRawJSON(value: unknown): boolean;
```

Defined in: [packages/util-types/src/guards/is-raw-json.ts:37](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-types/src/guards/is-raw-json.ts#L37)

Detects whether `value` is a raw JSON object, the result of
[`JSON.rawJSON`](https://mdn.io/Global_Objects/JSON/rawJSON), which
`JSON.stringify` writes out verbatim instead of serializing, section 25.5
of the specification.

The check is the captured `JSON.isRawJSON`, which reads the internal slot
`JSON.rawJSON` gives its result, so a frozen object carrying a `rawJSON`
property of its own does not pass. In a runtime without it, nothing does.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`boolean`

`true` if `value` is a raw JSON object; else, `false`.

## Since

3.0.0

## Example

```ts
import { isRawJSON } from '@openinf/util-types';

// @ts-expect-error -- TypeScript's lib does not declare JSON.rawJSON yet.
isRawJSON(JSON.rawJSON('12345678901234567890')); // ↪ true

isRawJSON({ rawJSON: '1' }); // ↪ false
```
