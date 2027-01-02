---
title: Announcing OpenINF SDK 3.2
author: DerekNonGeneric
category: release
sdk_release: '3.2.0'
banner: release-3-2
body_classes:
  - release
excerpt: >-
  OpenINF SDK 3.2 cleans the data that comes into your program. Fields nobody
  asked for are left out, defaults are filled in, and text becomes numbers, all
  from the guard you already have.
lede: >-
  A guard can now clean the data that comes in, as well as check it. Limits are
  ready-made, a JSON Schema can become a guard, and checking an object is about
  five times faster.
---

Today we are releasing **OpenINF SDK 3.2**. A guard has always been able to tell
you whether data is right. With this release, the same guard can also put it in
order: leave out what you never asked for, fill in what is missing, and turn the
text of a form or a setting into the number you need.

Every program has an edge where data comes in. A request arrives with fields
that your code never expected. A setting that should be a number is a piece of
text, because environment variables always are. Checking finds these problems,
and then somebody still has to write the code that deals with them, by hand,
next to the check. That code is where a stray `isAdmin` slips through.

The new `clean` function does that work for you. Call `clean(guard, data)` with
your guard and whatever came in. You get back a `value` with only the fields
that the guard names, or the list of `issues` to fix.

<!-- demo: clean -->

Four things stand out in this release:

- [`clean`](#clean-data-as-it-comes-in) takes in data from outside and gives
  back only what your guard names.
- [Ready-made limits](#limits-you-dont-have-to-write) cover the numbers and
  texts that have to stay within a range.
- A [JSON Schema can become a guard](#a-guard-from-the-schema-you-already-have),
  with its TypeScript type.
- Guards for objects are
  [about five times faster](#faster-checks-with-no-change-to-your-code).

Nothing was removed, so moving from 3.1 is [one command](#get-started). To try
the examples below, install the package that they use:

```bash
npm install @openinf/util@latest
```

Each example is a whole file: save it with a name that ends in `.mts`, and run
it with Node.js 22.18 or later. Node.js ignores the types, so let your editor or
`tsc` check those.

## Clean data as it comes in

Say your program reads its settings from the environment. Each one is text, some
may be missing, and around them are dozens of variables that you don't need.
Write down what you need as a guard, and hand both to `clean`:

```ts
import {
  clean,
  fromText,
  hasInterface,
  isBoolean,
  isIntegerInRange,
  isString,
  withDefault,
} from '@openinf/util';

interface Settings {
  HOST: string;
  PORT: number;
  VERBOSE: boolean;
}

const isSettings = hasInterface<Settings>('Settings', {
  HOST: withDefault(isString, 'localhost'),
  PORT: fromText(isIntegerInRange(1, 65_535)),
  VERBOSE: withDefault(fromText(isBoolean), false),
});

const good = clean(isSettings, { PORT: '3000', SECRET_KEY: 'hunter2' });
console.log(good.value);
// ↪ { HOST: 'localhost', PORT: 3000, VERBOSE: false }

const bad = clean(isSettings, { PORT: '99999', VERBOSE: 'maybe' });
console.log(bad.issues);
// ↪ [
//     {
//       message: 'Expected value to be an integer from 1 to 65535',
//       path: [ 'PORT' ]
//     },
//     { message: 'Expected value to be a boolean', path: [ 'VERBOSE' ] }
//   ]
```

In your own program, the second argument is `process.env`. What comes back is a
new object, typed as `Settings`, and what you passed in stays as it was.

Each issue says what is wrong and where. The `path` lists the keys that lead to
the field, so a port inside a `server` object would be `['server', 'port']`.

`fromText` only reads what has one clear meaning. `'false'` is `false`, and an
empty text is refused instead of being read as zero. For anything else, such as
a date, `withConversion` takes a function of yours.

`clean` leaves out a field wherever the guard says which fields belong, however
deep that is. It has nothing to go by where a guard only says `isObject`, and it
leaves the instances of your classes as they are, while reading `process.env`
like a plain object.

## Limits you don't have to write

Few numbers are allowed to be just any number. Until now, a limit meant a guard
of your own, with its message and its JSON Schema written beside it. Three
functions now make that guard for you, and its message:

```ts
import {
  isIntegerInRange,
  isNumberInRange,
  isStringOfLength,
  toStandardSchema,
} from '@openinf/util';

const isPort = isIntegerInRange(1, 65_535);
const isPercentage = isNumberInRange(0, 100);
const isUserName = isStringOfLength(3, 20);

console.log(isPort(8080), isPort(70_000)); // ↪ true false
console.log(isPercentage(99.5)); // ↪ true
console.log(isUserName('al')); // ↪ false

const { jsonSchema } = toStandardSchema(isPort)['~standard'];
console.log(jsonSchema.input({ target: 'draft-2020-12' }));
// ↪ {
//     '$schema': 'https://json-schema.org/draft/2020-12/schema',
//     type: 'integer',
//     minimum: 1,
//     maximum: 65535
//   }
```

Leave out the second number, and there is only a smallest one. Since the limits
are in the JSON Schema too, a language model that calls your tool is told about
them before it picks a value.

## A guard from the schema you already have

Sometimes the description of the data comes first: an API publishes a JSON
Schema, or another team keeps one. `fromJsonSchema` turns it into a guard, and
TypeScript reads the type from the schema:

```ts
import { fromJsonSchema } from '@openinf/util';

const isBooking = fromJsonSchema({
  type: 'object',
  properties: {
    room: { enum: ['garden', 'attic'] },
    nights: { type: 'integer', minimum: 1 },
  },
  required: ['room'],
});

const request: unknown = { room: 'attic', nights: 2 };

if (isBooking(request)) {
  console.log(request.room); // ↪ attic
}

try {
  fromJsonSchema({ type: 'object', unevaluatedProperties: false });
} catch (error) {
  console.log((error as Error).message);
  // ↪ Expected JSON Schema at '#' to only have keywords that a guard can
  //   check, but got 'unevaluatedProperties'
}
```

The second half of the example matters as much as the first. A schema can ask
for something that our guards cannot check, and then you get an error at once
that says where. No rule is skipped without telling you.

We compared these guards with Ajv, a widely used JSON Schema validator, on the
671 tool schemas of 20 MCP servers, with about 100,000 made-up values. With a
guard supplied for each `format`, the two gave the same answer every time.

<!-- demo: schema -->

Use it for schemas that you trust. A schema can hold a pattern that never
finishes matching, so one from a stranger should not become a guard.

## Faster checks, with no change to your code

A guard from `hasInterface` now reads its fields once, when it is first used,
instead of every time. On our machine, checking a small object went from about
370 to 65 nanoseconds, and an object with a list and another object inside it
from about 1,400 to 190.

<!-- demo: race -->

There is one thing to know: a field that you add to the object of guards after
the first check is ignored.

## Get started

OpenINF SDK 3.2 is available on npm today. The same command installs it and
upgrades from 3.1:

```bash
npm install @openinf/util@latest
```

If your project also lists other packages of ours, such as `@openinf/assert`,
add them to the command, so that they all move to 3.2 together.

> [!NOTE]
>
> `clean`, its three helpers and `fromJsonSchema` are marked as experimental.
> They are tested like everything else, and we may still change how they are
> called in a minor release, once we know how you use them. That makes now the
> best time to [tell us what you think][issues].

[Checking the Shape of Data][checking] shows how to build a guard for your own
data, and the [API reference][reference] covers every export.

In 3.0 you described your data once. In 3.1 that description could speak to a
model. With 3.2, it takes care of the data itself, before the rest of your
program ever sees it. We can't wait to see what you build with it!

<!-- prettier-ignore-start -->
<!-- LINK LABEL DEFINITIONS - START -->

[checking]: https://open.inf.is/docs/sdk/guides/checking-data/
[issues]: https://github.com/OpenINF/sdk/issues
[reference]: https://open.inf.is/docs/sdk/

<!-- LINK LABEL DEFINITIONS - END -->
<!-- prettier-ignore-end -->
