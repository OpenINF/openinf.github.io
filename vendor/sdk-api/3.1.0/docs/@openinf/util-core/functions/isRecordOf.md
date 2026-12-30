[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-core](../README.md) / isRecordOf

# Function: isRecordOf()

```ts
function isRecordOf<T>(guard: Guard<T>): Guard<Record<string, T>>;
```

Defined in: [packages/util-core/src/guards/is-record-of.ts:30](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-core/src/guards/is-record-of.ts#L30)

Creates a guard that tests if a value is a plain object used as a dictionary:
every enumerable property of its own, whatever the key, has a value that
satisfies another guard. Properties with a symbol key are not checked.

## Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> `T` |

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `guard` | <code class="sdk-type">[Guard](../type-aliases/Guard.md)\<T\></code> | The guard for each value. |

## Returns

<code class="sdk-type">[Guard](../type-aliases/Guard.md)\<Record\<string, T\>\></code>

The guard.

## Since

3.0.0

## Example

```ts
import { isNumber, isRecordOf } from '@openinf/util-core';

const isScores = isRecordOf(isNumber);

isScores({ ada: 3, grace: 5 }); // ↪ true

isScores({ ada: 'three' }); // ↪ false

isScores([3, 5]); // ↪ false
```
