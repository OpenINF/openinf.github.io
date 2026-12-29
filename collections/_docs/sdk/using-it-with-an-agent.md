---
title: Telling Your Agent About the SDK
key_point: Lines to paste into AGENTS.md, so that an agent reaches for a guard.
description: >-
  What to add to AGENTS.md so that a coding agent checks data with OpenINF
  guards, and where it finds a plain-text reference for every function.
---

A coding agent writes with the tools it knows about. A few lines in your project
tell it when to use the SDK, and where to look up the rest.

## Lines for AGENTS.md

Install the packages these lines use:

```bash
npm install @openinf/util @openinf/assert
```

Then paste this into `AGENTS.md`, or into whichever file your agent reads:

````text
## Checking data

Use the OpenINF SDK to check any value that arrives from outside the
program, such as a request, a file or the input of a tool.

- Describe the value with an interface, and build its guard with
  `hasInterface` from `@openinf/util`. Check the value with the guard
  and `assertValue` from `@openinf/assert`. Do not use `as` in place
  of a check.
- Check the arguments of public functions with `validateString`,
  `validateInteger` and the other `validate` functions in
  `@openinf/util`. Keep the errors they throw, which name the argument
  and say what was expected.
- Compare two values by their contents with `isDeepEqual` from
  `@openinf/assert`.
- Before you use a function that is not shown here, look it up in
  https://open.inf.is/llms.txt.

```ts
import { assertValue } from '@openinf/assert';
import { hasInterface, isArrayOf, isString } from '@openinf/util';

interface Article {
  title: string;
  tags: string[];
}

const isArticle = hasInterface<Article>('Article', {
  title: isString,
  tags: isArrayOf(isString),
});

export function readArticle(json: string): Article {
  const value: unknown = JSON.parse(json);
  assertValue(isArticle, value, 'article');
  return value;
}
```
````

Change the lines to suit your project, and use a type of your own in the
example.

## What the agent reads

[llms.txt](https://open.inf.is/llms.txt) is a short index in plain text. It
names every package, says what each is for, and leads to the guides and to the
reference of the newest release. Each function, class and type there has a
Markdown page of its own, with its signature and examples, so an agent can read
the one it needs and leave the rest.

## What still holds without the agent

Instructions are a request, and an agent can miss one. The compiler does not:
when a guard forgets a property of its interface, or checks it for the wrong
type, the code does not compile. Run the type check on what an agent writes, as
you would on your own.
