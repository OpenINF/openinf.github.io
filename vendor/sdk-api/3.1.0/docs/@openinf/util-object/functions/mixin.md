[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / mixin

# Function: mixin()

## Call Signature

```ts
function mixin<
  T extends object,
  U extends object,
  V extends object,
  W extends object,
  X extends object,
  Y extends object,
  Z extends object,
>(
  target: T,
  source1: U,
  source2: V,
  source3: W,
  source4: X,
  source5: Y,
  source6: Z,
): T & U & V & W & X & Y & Z;
```

Defined in: [packages/util-object/src/helpers/mixin.ts:26](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/helpers/mixin.ts#L26)

Copies the values of all enumerable (own or inherited) properties of one or
more source objects to the target object. Only string keys are copied, and
`__proto__`, `constructor` and `prototype` are skipped, since writing them
could reach a prototype.

### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t"></a> <code class="sdk-type">T extends object</code> |
| <a id="type-parameter-u"></a> <code class="sdk-type">U extends object</code> |
| <a id="type-parameter-v"></a> <code class="sdk-type">V extends object</code> |
| <a id="type-parameter-w"></a> <code class="sdk-type">W extends object</code> |
| <a id="type-parameter-x"></a> <code class="sdk-type">X extends object</code> |
| <a id="type-parameter-y"></a> <code class="sdk-type">Y extends object</code> |
| <a id="type-parameter-z"></a> <code class="sdk-type">Z extends object</code> |

### Parameters

| Parameter | Type |
| ------ | ------ |
| `target` | `T` |
| `source1` | `U` |
| `source2` | `V` |
| `source3` | `W` |
| `source4` | `X` |
| `source5` | `Y` |
| `source6` | `Z` |

### Returns

<code class="sdk-type">T & U & V & W & X & Y & Z</code>

The modified target object

### Since

3.0.0

### Example

```ts
import { mixin } from '@openinf/util-object';

const withId = Object.create({ id: 7 }) as Record<string, unknown>;
const target = mixin({ name: 'job' }, withId);

target['id']; // ↪ 7
```

## Call Signature

```ts
function mixin<
  T extends object,
  U extends object,
  V extends object,
  W extends object,
  X extends object,
  Y extends object,
>(
  target: T,
  source1: U,
  source2: V,
  source3: W,
  source4: X,
  source5: Y,
): T & U & V & W & X & Y;
```

Defined in: [packages/util-object/src/helpers/mixin.ts:43](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/helpers/mixin.ts#L43)

Copies the values of all enumerable (own or inherited) properties of one or
more source objects to the target object. Only string keys are copied, and
`__proto__`, `constructor` and `prototype` are skipped, since writing them
could reach a prototype.

### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t-1"></a> <code class="sdk-type">T extends object</code> |
| <a id="type-parameter-u-1"></a> <code class="sdk-type">U extends object</code> |
| <a id="type-parameter-v-1"></a> <code class="sdk-type">V extends object</code> |
| <a id="type-parameter-w-1"></a> <code class="sdk-type">W extends object</code> |
| <a id="type-parameter-x-1"></a> <code class="sdk-type">X extends object</code> |
| <a id="type-parameter-y-1"></a> <code class="sdk-type">Y extends object</code> |

### Parameters

| Parameter | Type |
| ------ | ------ |
| `target` | `T` |
| `source1` | `U` |
| `source2` | `V` |
| `source3` | `W` |
| `source4` | `X` |
| `source5` | `Y` |

### Returns

<code class="sdk-type">T & U & V & W & X & Y</code>

The modified target object

### Since

3.0.0

### Example

```ts
import { mixin } from '@openinf/util-object';

const withId = Object.create({ id: 7 }) as Record<string, unknown>;
const target = mixin({ name: 'job' }, withId);

target['id']; // ↪ 7
```

## Call Signature

```ts
function mixin<
  T extends object,
  U extends object,
  V extends object,
  W extends object,
  X extends object,
>(target: T, source1: U, source2: V, source3: W, source4: X): T & U & V & W & X;
```

Defined in: [packages/util-object/src/helpers/mixin.ts:58](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/helpers/mixin.ts#L58)

Copies the values of all enumerable (own or inherited) properties of one or
more source objects to the target object. Only string keys are copied, and
`__proto__`, `constructor` and `prototype` are skipped, since writing them
could reach a prototype.

### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t-2"></a> <code class="sdk-type">T extends object</code> |
| <a id="type-parameter-u-2"></a> <code class="sdk-type">U extends object</code> |
| <a id="type-parameter-v-2"></a> <code class="sdk-type">V extends object</code> |
| <a id="type-parameter-w-2"></a> <code class="sdk-type">W extends object</code> |
| <a id="type-parameter-x-2"></a> <code class="sdk-type">X extends object</code> |

### Parameters

| Parameter | Type |
| ------ | ------ |
| `target` | `T` |
| `source1` | `U` |
| `source2` | `V` |
| `source3` | `W` |
| `source4` | `X` |

### Returns

<code class="sdk-type">T & U & V & W & X</code>

The modified target object

### Since

3.0.0

### Example

```ts
import { mixin } from '@openinf/util-object';

const withId = Object.create({ id: 7 }) as Record<string, unknown>;
const target = mixin({ name: 'job' }, withId);

target['id']; // ↪ 7
```

## Call Signature

```ts
function mixin<
  T extends object,
  U extends object,
  V extends object,
  W extends object,
>(target: T, source1: U, source2: V, source3: W): T & U & V & W;
```

Defined in: [packages/util-object/src/helpers/mixin.ts:65](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/helpers/mixin.ts#L65)

Copies the values of all enumerable (own or inherited) properties of one or
more source objects to the target object. Only string keys are copied, and
`__proto__`, `constructor` and `prototype` are skipped, since writing them
could reach a prototype.

### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t-3"></a> <code class="sdk-type">T extends object</code> |
| <a id="type-parameter-u-3"></a> <code class="sdk-type">U extends object</code> |
| <a id="type-parameter-v-3"></a> <code class="sdk-type">V extends object</code> |
| <a id="type-parameter-w-3"></a> <code class="sdk-type">W extends object</code> |

### Parameters

| Parameter | Type |
| ------ | ------ |
| `target` | `T` |
| `source1` | `U` |
| `source2` | `V` |
| `source3` | `W` |

### Returns

<code class="sdk-type">T & U & V & W</code>

The modified target object

### Since

3.0.0

### Example

```ts
import { mixin } from '@openinf/util-object';

const withId = Object.create({ id: 7 }) as Record<string, unknown>;
const target = mixin({ name: 'job' }, withId);

target['id']; // ↪ 7
```

## Call Signature

```ts
function mixin<T extends object, U extends object, V extends object>(
  target: T,
  source1: U,
  source2: V,
): T & U & V;
```

Defined in: [packages/util-object/src/helpers/mixin.ts:71](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/helpers/mixin.ts#L71)

Copies the values of all enumerable (own or inherited) properties of one or
more source objects to the target object. Only string keys are copied, and
`__proto__`, `constructor` and `prototype` are skipped, since writing them
could reach a prototype.

### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t-4"></a> <code class="sdk-type">T extends object</code> |
| <a id="type-parameter-u-4"></a> <code class="sdk-type">U extends object</code> |
| <a id="type-parameter-v-4"></a> <code class="sdk-type">V extends object</code> |

### Parameters

| Parameter | Type |
| ------ | ------ |
| `target` | `T` |
| `source1` | `U` |
| `source2` | `V` |

### Returns

<code class="sdk-type">T & U & V</code>

The modified target object

### Since

3.0.0

### Example

```ts
import { mixin } from '@openinf/util-object';

const withId = Object.create({ id: 7 }) as Record<string, unknown>;
const target = mixin({ name: 'job' }, withId);

target['id']; // ↪ 7
```

## Call Signature

```ts
function mixin<T extends object, U extends object>(target: T, source: U): T & U;
```

Defined in: [packages/util-object/src/helpers/mixin.ts:76](https://github.com/OpenINF/sdk/blob/44fd4a22e7f01d8973872c35f4a120f37eec01f3/packages/util-object/src/helpers/mixin.ts#L76)

Copies the values of all enumerable (own or inherited) properties of one or
more source objects to the target object. Only string keys are copied, and
`__proto__`, `constructor` and `prototype` are skipped, since writing them
could reach a prototype.

### Type Parameters

| Type Parameter |
| ------ |
| <a id="type-parameter-t-5"></a> <code class="sdk-type">T extends object</code> |
| <a id="type-parameter-u-5"></a> <code class="sdk-type">U extends object</code> |

### Parameters

| Parameter | Type |
| ------ | ------ |
| `target` | `T` |
| `source` | `U` |

### Returns

<code class="sdk-type">T & U</code>

The modified target object

### Since

3.0.0

### Example

```ts
import { mixin } from '@openinf/util-object';

const withId = Object.create({ id: 7 }) as Record<string, unknown>;
const target = mixin({ name: 'job' }, withId);

target['id']; // ↪ 7
```
