[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-string](../README.md) / isEmail

# Function: isEmail()

```ts
function isEmail(value: unknown): value is Email;
```

Defined in: [packages/util-string/src/guards/is-email.ts:34](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-string/src/guards/is-email.ts#L34)

Detects whether `value` has a nonempty local part and a dotted domain,
without whitespace or additional `@` characters.

This is a basic syntax check, not a check that the address exists. Its
scans stay linear even for long invalid input.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `value` | `unknown` | The value to identify. |

## Returns

`value is Email`

`true` if `value` is an email address; else, `false`.

## Since

3.0.0

## Example

```ts
import { isEmail } from '@openinf/util-string';

isEmail('foo@example.com'); // ↪ true

isEmail('foo@'); // ↪ false
```
