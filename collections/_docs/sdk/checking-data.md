---
title: Checking the Shape of Data
key_point: How to check what arrives from outside, and use guards as schemas.
description: >-
  How to build a guard for the data your program receives, and hand it to a
  form, router or API library, or to an AI tool, as a Standard Schema.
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
  summary?: string | undefined;
}

const isArticle = hasInterface<Article>('Article', {
  title: isString,
  state: isOneOf('draft', 'published'),
  tags: isArrayOf(isString),
  summary: optional(isString),
});

const received: unknown = JSON.parse('{"title":"Hello","tags":[]}');

isArticle(received); // ↪ false, `state` is missing
```

The compiler compares the guards with the interface, so a property that is
forgotten, or checked for the wrong type, does not compile. `summary` may be
missing, because its guard comes from `optional`. That accepts `undefined` too,
and in a project made with `tsc --init` the interface has to say so.

These make guards from other guards:

- `hasInterface(name, guards)` accepts an object with the properties given.
- `isArrayOf(guard)` accepts an array whose every element passes.
- `isTupleOf(...guards)` accepts an array of that length, with a guard for each
  element.
- `isRecordOf(guard)` accepts a plain object whose every value passes. It looks
  at the object's own properties, as `Object.values` does, so one with a symbol
  key or one that is not enumerable goes unchecked.
- `isOneOf(...values)` accepts one of the values.
- `optional(guard)` accepts `undefined` and whatever the guard does. An object
  may also leave out a property that is checked with it.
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

## Using a guard as the input of an AI tool

A language model that calls your code reads a
[JSON Schema](https://json-schema.org) to learn what to send, and what it sends
needs a check like anything else from outside. One guard does both. The schema
from `toStandardSchema` also gives a JSON Schema, in the way that
[Standard JSON Schema](https://standardschema.dev/json-schema) describes, so it
fits the Vercel AI SDK, the official MCP server and other libraries that ask for
one. This is a tool for the Vercel AI SDK, version 6 or later:

```ts
import {
  hasInterface,
  isNumber,
  isString,
  optional,
  toStandardSchema,
  withDescription,
} from '@openinf/util-core';
import { tool } from 'ai';

interface ForecastQuery {
  city: string;
  days?: number | undefined;
}

const isForecastQuery = hasInterface<ForecastQuery>('ForecastQuery', {
  city: withDescription(isString, 'The city, in English'),
  days: optional(withDescription(isNumber, 'How many days to look ahead')),
});

const forecast = tool({
  description: 'The weather of the coming days',
  inputSchema: toStandardSchema(isForecastQuery),
  execute: ({ city, days = 1 }) => `${city}: sun for ${days} days`,
});
```

A call that does not fit never reaches `execute`. Its error says what was
expected and where. When the call to the model allows more than one step, which
`stopWhen` sets, the model reads that error and can try again. For a tool on an
MCP server, see
[Checking What an Agent Sends Your Tool](https://open.inf.is/docs/sdk/guides/checking-tool-input/).
For other libraries, and for checking what a model answers, see
[Using Guards With Other Libraries](https://open.inf.is/docs/sdk/guides/using-guards-with-other-libraries/).

The guards in the OpenINF packages have a JSON Schema wherever JSON can hold
what they accept. Give a guard of your own one in `jsonSchema`:

```ts
import { isNumber } from '@openinf/util-core';

function isDays(value: unknown): value is number {
  return isNumber(value) && value >= 1 && value <= 7;
}
isDays.expectation = 'be a number of days from 1 to 7';
isDays.jsonSchema = { type: 'number', minimum: 1, maximum: 7 };
```
