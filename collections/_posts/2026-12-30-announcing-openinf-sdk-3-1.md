---
title: Announcing OpenINF SDK 3.1
author: DerekNonGeneric
category: release
sdk_release: '3.1.0'
banner: release-3-1
body_classes:
  - release
excerpt: >-
  OpenINF SDK 3.1 lets a guard describe itself to a language model, so one
  definition tells an AI tool what to send and checks what arrives. Errors now
  name the part of a value that is wrong.
lede: >-
  A guard can now tell a language model what to send, and check what comes back.
  Errors name the part that is wrong, and optional properties can be left out.
---

Today we are releasing **OpenINF SDK 3.1**. In 3.0, you defined a check once,
and the type, the test and the message came from that single definition. In 3.1,
the same definition can also tell a language model what to send to your program.

That matters because more and more of the code we write is called by a model. An
agent picks a tool, fills in its input, and your function runs with whatever it
sent. The model has to know what you expect before it calls, your program has to
check what arrives, and when the two disagree, the model has to learn why. Until
now that meant a schema for the model beside the guard for your program. Now the
guard is enough.

Four things stand out in this release:

- A guard can be
  [the input of an AI tool](#one-definition-for-your-code-and-the-model), in the
  Vercel AI SDK, the official MCP server and other libraries.
- Errors
  [name the part that is wrong](#errors-that-name-the-part-that-is-wrong),
  however deep it sits in the value.
- Optional properties
  [can be left out](#optional-properties-that-can-be-left-out) of the data, as
  they are in real JSON.
- Helpers that read an object
  [accept your interfaces](#helpers-that-accept-your-interfaces) as you wrote
  them.

Nothing was removed, so moving from 3.0 is [one command](#get-started). To try
the examples below, install the packages that they use:

```bash
npm install @openinf/util @openinf/util-object @openinf/assert ai
```

Each example is a whole file: save it with a name that ends in `.mts`, and run
it with Node.js 22.18 or later. Node.js ignores the types, so let your editor or
`tsc` check those.

## One definition for your code and the model

A language model reads a [JSON Schema][] to learn what a tool takes. The schema
from `toStandardSchema` now includes one, so a guard goes straight into a
library that calls tools. This example uses the Vercel AI SDK, the `ai` package:

```ts
import {
  hasInterface,
  isNumber,
  isString,
  optional,
  toStandardSchema,
  withDescription,
} from '@openinf/util';
import { tool } from 'ai';

interface ForecastQuery {
  city: string;
  days?: number | undefined;
}

const isForecastQuery = hasInterface<ForecastQuery>('ForecastQuery', {
  city: withDescription(isString, 'The city, in English'),
  days: optional(isNumber),
});

const query = toStandardSchema(isForecastQuery);

export const forecast = tool({
  description: 'The weather of the coming days',
  inputSchema: query,
  execute: ({ city, days = 1 }) => `Sun in ${city}, days: ${days}`,
});

const { jsonSchema } = query['~standard'];
console.log(jsonSchema.input({ target: 'draft-2020-12' }));
// ↪ {
//     '$schema': 'https://json-schema.org/draft/2020-12/schema',
//     title: 'ForecastQuery',
//     type: 'object',
//     properties: {
//       city: { type: 'string', description: 'The city, in English' },
//       days: { type: 'number' }
//     },
//     required: [ 'city' ]
//   }
```

The compiler knows that `city` is a string inside `execute`, because it reads
the type from the same guard. If the model sends `days: 'three'`, `execute`
never runs, and the error says `Expected value to be a number`, with the path
`days`. Give the call more than one step with `stopWhen`, and the model reads
that error and can correct itself.

A guard hands over its schema through a shared standard, [Standard JSON
Schema][], so nothing here is tied to one library. We ran a guard as a tool in
the Vercel AI SDK, the OpenAI and Anthropic SDKs, the OpenAI Agents SDK, the
official MCP server and TanStack AI, and as a request body in hono-openapi.

Our guards describe themselves wherever JSON can hold what they accept. For a
guard of your own, set `jsonSchema` on it. `withDescription` adds the sentence a
model reads to learn what a value is for.

## Errors that name the part that is wrong

An error about a large object is only useful if you can find the mistake in it.
When a guard is made from other guards, `assertValue` now says which parts did
not fit, and what each one has to be:

```ts
import { assertValue } from '@openinf/assert';
import {
  and,
  hasInterface,
  isArrayOf,
  isInteger,
  isPositive,
  isString,
} from '@openinf/util';

interface Order {
  id: string;
  quantity: number;
  tags: string[];
}

const isOrder = hasInterface<Order>('Order', {
  id: isString,
  quantity: and(isInteger, isPositive),
  tags: isArrayOf(isString),
});

const received: unknown = { id: 'A-17', quantity: 0, tags: ['gift', 7] };

try {
  assertValue(isOrder, received, 'order');
} catch (error) {
  console.log((error as Error).message);
}
```

This is the message, wrapped here to fit:

```text
Expected “order” to implement 'Order' but received:
{"id":"A-17","quantity":0,"tags":["gift",7]}
(“quantity” has to be a positive number; “tags[1]” has to be a string)
```

The part after `received` is more exact as well. A `Map` is shown with its
contents, `NaN` and `undefined` are shown as they are, and `'1'` can be told
from `1`.

## Optional properties that can be left out

Most JSON leaves out a field that has no value. A guard for an object now
accepts that. Check the property with `optional`, and the object passes with or
without it:

```ts
import { hasInterface, isString, optional } from '@openinf/util';

interface User {
  name: string;
  nickname?: string | undefined;
}

const isUser = hasInterface<User>('User', {
  name: isString,
  nickname: optional(isString),
});

console.log(isUser({ name: 'Ada' })); // ↪ true
console.log(isUser({ name: 'Ada', nickname: 'Countess' })); // ↪ true
console.log(isUser({ nickname: 'Countess' })); // ↪ false
```

The guard narrows to `User` itself, with `nickname` still optional, so a form,
route or API that takes its types from the guard asks for no more than it needs.
`hasProperties`, in `@openinf/util-object`, treats such a property the same way.

## Helpers that accept your interfaces

In `@openinf/util-object`, the helpers that read an object key by key now take a
value typed by an `interface` or a class. `getEntries`, `getOwnKeys` and
`equalOwnProperties` are three of them:

```ts
import { getEntries } from '@openinf/util-object';

interface Size {
  width: number;
  height: number;
}

const size: Size = { width: 3, height: 4 };

for (const [name, value] of getEntries(size)) {
  console.log(name, value);
}
// ↪ width 3
// ↪ height 4
```

`merge` and `indexInArray`, two helpers in `@openinf/util-array`, now accept a
readonly array to read from, and so do the errors that list expected types.

## Tested with values no one thought of

Examples only cover what their author had in mind. For 3.1 we went through every
public export of all thirteen packages, and compared `isDeepEqual` with the
comparison built into Node.js on millions of generated pairs. We ran the tests
in Chromium, Firefox and WebKit, the engine of Safari, as well as on Windows and
Linux.

What we learned went into this release, with fixes for older versions of Firefox
among them, and into the [checks that run on every change][ci]. They generate
values of their own and hold the SDK to rules that have to be true for any of
them: built-in objects that differ are never called equal, and a guard always
answers yes or no. When JavaScript gains a new kind of object, our build fails
until we have covered it.

## Get started

OpenINF SDK 3.1 is available on npm today. The same command installs it and
upgrades from 3.0:

```bash
npm install @openinf/util@latest @openinf/assert@latest
```

Two things are good to know when you upgrade:

- The wording of some errors has changed. If a test compares a whole message,
  update what it expects.
- With TypeScript's `exactOptionalPropertyTypes` on, as in a project made with
  `tsc --init`, `hasInterface<User>` now narrows to `User`. Before, it narrowed
  to `Required<User>`, as if every property were there. Declare an optional
  property as `nickname?: string | undefined`, as in the example above.

[Checking the Shape of Data][checking] shows how to build a guard for your own
data, and the [API reference][reference] covers every export. If a guard ever
gives you the wrong answer, [we want to hear about it][issues].

3.0 let a guard explain itself to the people who read its errors. With 3.1, it
can explain itself to a model too, before anything goes wrong. We can't wait to
see what you build with it!

<!-- prettier-ignore-start -->
<!-- LINK LABEL DEFINITIONS - START -->

[checking]: https://open.inf.is/docs/sdk/guides/checking-data/
[ci]: https://github.com/OpenINF/sdk/actions/workflows/ci.yml
[issues]: https://github.com/OpenINF/sdk/issues
[JSON Schema]: https://json-schema.org
[reference]: https://open.inf.is/docs/sdk/
[Standard JSON Schema]: https://standardschema.dev/json-schema

<!-- LINK LABEL DEFINITIONS - END -->
<!-- prettier-ignore-end -->
