[**OpenINF**](../../../README.md)

***

[OpenINF](../../../packages.md) / [@openinf/util-object](../README.md) / deepAssign

# Function: deepAssign()

## Call Signature

```ts
function deepAssign<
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

Defined in: [packages/util-object/src/helpers/deep-assign.ts:27](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-object/src/helpers/deep-assign.ts#L27)

Copies the values of all enumerable own properties of one or more source
objects to the target object, recursively copying all nested plain objects
and arrays as well. Any other object (a function, a `Date`, a `Map`, a class
instance) is assigned by reference. Only string keys are copied, and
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
import { deepAssign } from '@openinf/util-object';

const defaults = { retry: { times: 3 } };
const options = deepAssign({}, defaults);

options['retry'] === defaults.retry; // ↪ false
(options['retry'] as { times: number }).times; // ↪ 3
```

## Call Signature

```ts
function deepAssign<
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

Defined in: [packages/util-object/src/helpers/deep-assign.ts:44](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-object/src/helpers/deep-assign.ts#L44)

Copies the values of all enumerable own properties of one or more source
objects to the target object, recursively copying all nested plain objects
and arrays as well. Any other object (a function, a `Date`, a `Map`, a class
instance) is assigned by reference. Only string keys are copied, and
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
import { deepAssign } from '@openinf/util-object';

const defaults = { retry: { times: 3 } };
const options = deepAssign({}, defaults);

options['retry'] === defaults.retry; // ↪ false
(options['retry'] as { times: number }).times; // ↪ 3
```

## Call Signature

```ts
function deepAssign<
  T extends object,
  U extends object,
  V extends object,
  W extends object,
  X extends object,
>(target: T, source1: U, source2: V, source3: W, source4: X): T & U & V & W & X;
```

Defined in: [packages/util-object/src/helpers/deep-assign.ts:59](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-object/src/helpers/deep-assign.ts#L59)

Copies the values of all enumerable own properties of one or more source
objects to the target object, recursively copying all nested plain objects
and arrays as well. Any other object (a function, a `Date`, a `Map`, a class
instance) is assigned by reference. Only string keys are copied, and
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
import { deepAssign } from '@openinf/util-object';

const defaults = { retry: { times: 3 } };
const options = deepAssign({}, defaults);

options['retry'] === defaults.retry; // ↪ false
(options['retry'] as { times: number }).times; // ↪ 3
```

## Call Signature

```ts
function deepAssign<
  T extends object,
  U extends object,
  V extends object,
  W extends object,
>(target: T, source1: U, source2: V, source3: W): T & U & V & W;
```

Defined in: [packages/util-object/src/helpers/deep-assign.ts:66](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-object/src/helpers/deep-assign.ts#L66)

Copies the values of all enumerable own properties of one or more source
objects to the target object, recursively copying all nested plain objects
and arrays as well. Any other object (a function, a `Date`, a `Map`, a class
instance) is assigned by reference. Only string keys are copied, and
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
import { deepAssign } from '@openinf/util-object';

const defaults = { retry: { times: 3 } };
const options = deepAssign({}, defaults);

options['retry'] === defaults.retry; // ↪ false
(options['retry'] as { times: number }).times; // ↪ 3
```

## Call Signature

```ts
function deepAssign<T extends object, U extends object, V extends object>(
  target: T,
  source1: U,
  source2: V,
): T & U & V;
```

Defined in: [packages/util-object/src/helpers/deep-assign.ts:72](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-object/src/helpers/deep-assign.ts#L72)

Copies the values of all enumerable own properties of one or more source
objects to the target object, recursively copying all nested plain objects
and arrays as well. Any other object (a function, a `Date`, a `Map`, a class
instance) is assigned by reference. Only string keys are copied, and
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
import { deepAssign } from '@openinf/util-object';

const defaults = { retry: { times: 3 } };
const options = deepAssign({}, defaults);

options['retry'] === defaults.retry; // ↪ false
(options['retry'] as { times: number }).times; // ↪ 3
```

## Call Signature

```ts
function deepAssign<T extends object, U extends object>(
  target: T,
  source: U,
): T & U;
```

Defined in: [packages/util-object/src/helpers/deep-assign.ts:77](https://github.com/OpenINF/sdk/blob/5f09ee02fa2760dc254b3326ab8c9bc0da585c7d/packages/util-object/src/helpers/deep-assign.ts#L77)

Copies the values of all enumerable own properties of one or more source
objects to the target object, recursively copying all nested plain objects
and arrays as well. Any other object (a function, a `Date`, a `Map`, a class
instance) is assigned by reference. Only string keys are copied, and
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
import { deepAssign } from '@openinf/util-object';

const defaults = { retry: { times: 3 } };
const options = deepAssign({}, defaults);

options['retry'] === defaults.retry; // ↪ false
(options['retry'] as { times: number }).times; // ↪ 3
```
