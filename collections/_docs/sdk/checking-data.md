---
title: Checking the Shape of Data
key_point: How to check what arrives from outside, and use guards as schemas.
description: >-
  How to build a guard for the data your program receives, and hand it to a
  form, router or API library as a Standard Schema.
---

What a program receives from a request, a file or a form has the type someone
promised, which the compiler cannot check. A guard checks it while the program
runs, and gives the compiler the type at the same time.

## Building a guard

`hasInterface` checks an object, property by property. What each property holds
is checked by another guard, to any depth:

```ts
import {
  hasInterface,
  isArrayOf,
  isOneOf,
  isString,
  optional,
} from '@openinf/util-core';

interface Article {
  title: string;
  state: 'draft' | 'published';
  tags: string[];
  summary: string | undefined;
}

const isArticle = hasInterface<Article>('Article', {
  title: isString,
  state: isOneOf('draft', 'published'),
  tags: isArrayOf(isString),
  summary: optional(isString),
});

const received: unknown = JSON.parse('{"title":"Hello","tags":[]}');

isArticle(received); // ↪ false, `state` and `summary` are missing
```

The compiler compares the guards with the interface, so a property that is
forgotten, or checked for the wrong type, does not compile.

These make guards from other guards:

- `hasInterface(name, guards)` accepts an object with the properties given.
- `isArrayOf(guard)` accepts an array whose every element passes.
- `isTupleOf(...guards)` accepts an array of that length, with a guard for each
  element.
- `isRecordOf(guard)` accepts a plain object whose every value passes. It looks
  at the object's own properties, as `Object.values` does, so one with a symbol
  key or one that is not enumerable goes unchecked.
- `isOneOf(...values)` accepts one of the values.
- `optional(guard)` accepts `undefined` and whatever the guard does.
- `and(...guards)` accepts what all of them accept.
- `or(...guards)` accepts what any of them accepts.
- `not(guard)` accepts what the guard refuses.

## Using a guard as a schema

Many form, router and API libraries accept any validator that follows
[Standard Schema](https://standardschema.dev). `toStandardSchema` makes one from
a guard, and says which parts of a value are wrong:

```ts
import {
  hasInterface,
  isArrayOf,
  isString,
  toStandardSchema,
} from '@openinf/util-core';

const isPost = hasInterface<{ title: string; tags: string[] }>('Post', {
  title: isString,
  tags: isArrayOf(isString),
});

const schema = toStandardSchema(isPost);
const result = schema['~standard'].validate({ title: 'Hello', tags: ['a', 1] });

result.issues;
// ↪ [{ message: 'Expected value to be a string', path: ['tags', 1] }]
```

A guard answers yes or no and leaves the value as it is. To convert a value,
such as a string into a date, do that after the check.
