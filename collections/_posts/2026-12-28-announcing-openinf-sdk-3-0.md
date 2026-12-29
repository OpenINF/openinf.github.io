---
title: Announcing OpenINF SDK 3.0
author: DerekNonGeneric
category: release
sdk_release: '3.0.0'
banner: release-3-0
body_classes:
  - release
excerpt: >-
  Today we are releasing OpenINF SDK 3.0, the largest release in the history of
  the project: thirteen TypeScript packages for checking data, comparing values
  and reporting errors, with no third-party dependencies.
lede: >-
  Thirteen TypeScript packages for checking data, comparing values and reporting
  errors. Define a check once, and the type and the message come with it.
---

Today we are proud to announce **OpenINF SDK 3.0**, the largest release in the
history of the project and our first in nearly six years. It brings together
thirteen TypeScript packages for checking data, comparing values and reporting
errors. This is the foundation we have long wanted to offer, and it is ready for
you to build on.

OpenINF is an open source project that builds tools to help developers
aggregate, curate, disseminate, and apply information. One principle guides all
of that work: software should show its work. Code that makes a decision should
be able to say what it checked, what it found, and why it said no.

The SDK began as six small packages, written for the website of TC39, the
committee that standardizes JavaScript. The website took another direction, and
the packages became the basis for something far more ambitious. For 3.0, we
rebuilt them from the ground up, added seven more, and brought all thirteen into
a single SDK that is built, tested and released as one.

It arrives as the way software is written is changing. In September, more than
40% of new pull requests on GitHub were [started by a coding agent][octoverse].
As more code is produced, and faster, knowing that it is correct matters more
than ever. Much of that confidence has to come from the checks inside the code
itself, and those checks are what 3.0 is built around.

The central idea is that you define a check once. From that single definition,
the compiler learns the type, your program gets a test to run, and whoever reads
the error gets a clear sentence that says what was wrong. Because all three come
from the same place, they cannot drift apart.

Software that sits this deep in your code has to earn your trust, so the
evidence is public. Every change to the SDK runs [more than 1,400 tests][ci] and
[the examples in its documentation][examples]. No package brings in third-party
code when you install it. Each one is published with [a signed record of its
origin][releasing], which you can verify yourself.

This is how 3.0 compares with the packages it replaces:

|                                          | Before |     3.0 |
| ---------------------------------------- | -----: | ------: |
| Packages                                 |      6 |  **13** |
| Functions, classes and constants         |     74 | **274** |
| Third-party packages installed with them |     41 |   **0** |

Five things stand out in this release:

- Errors now
  [explain themselves](#one-definition-for-the-type-the-check-and-the-message),
  because each of our nearly 150 guards describes what it checks, alone or
  together with others.
- Your guards are [verified by the compiler](#guards-verified-by-the-compiler),
  which catches a forgotten property before the program runs.
- `Temporal` dates are
  [compared correctly](#comparing-temporal-dates-correctly), which Node.js
  itself does not yet offer.
- There is
  [a replacement for `lodash.isequal`](#a-replacement-for-lodashisequal), a
  deprecated package still downloaded more than 50 million times a week, at
  about half the size.
- Every package [can be traced](#small-packages-with-a-verifiable-origin) to the
  commit it was built from.

To start using it now, go to [Get started](#get-started). The rest of this post
looks at each of these in detail.

## Built to be relied on

We held all thirteen packages to the same standard. Installing the original six
brought in 41 packages from other projects, and installing all thirteen now
brings in none. Every guard describes in plain words what it checks, and [our
build rejects][guards] any that does not. The examples in our reference are
compiled on every change, and the results they show are checked.

Before this release we also went back through the whole repository, 781 files,
and fixed what we found. The tests that guard the result run on both the oldest
and the newest release of Node.js that we support.

The sections below show what that work makes possible, beginning with the idea
at the center of 3.0.

## One definition for the type, the check and the message

This is the part of 3.0 we are proudest of. It starts with a guard: a function
that checks a value and tells TypeScript what the value is.

When a type, a condition and a message are written apart, nothing keeps them in
step. Change the condition, and the message goes on describing the old one. So
in 3.0, every guard carries a description of what it checks, and when you
combine guards, their descriptions combine too:

```ts
import { assertValue } from '@openinf/assert';
import { and, isInteger, isPositive } from '@openinf/util';

const isQuantity = and(isInteger, isPositive);

function reserve(quantity: unknown): number {
  assertValue(isQuantity, quantity, 'quantity');
  return quantity; // a number from here on
}
```

Call `reserve(-1)`, and this is the error:

```text
AssertionError: Expected “quantity” to be an integer and be a positive
number but received: -1
```

No one had to write that message. The rule, the type and the sentence all come
from `isQuantity`. Tighten the rule, and all three change together. Whoever
reads the error, a person or a coding agent, learns what was wanted and what
arrived.

<!-- demo: rules -->

There are nearly 150 guards to build from, for everything from a safe integer to
a detached `ArrayBuffer`.

## Guards verified by the compiler

`hasInterface` builds a guard for a whole object, and TypeScript compares it
with your interface. Forget a property, or check it for the wrong type, and the
code does not compile. The error shows in your editor and when you run `tsc`.
Node.js on its own will not report it, because it runs TypeScript files without
checking their types.

```ts
import {
  and,
  hasInterface,
  isInteger,
  isOneOf,
  isPositive,
  isString,
  toStandardSchema,
} from '@openinf/util';

interface Order {
  id: string;
  quantity: number;
  status: 'open' | 'shipped';
}

const isOrder = hasInterface<Order>('Order', {
  id: isString,
  quantity: and(isInteger, isPositive),
  status: isOneOf('open', 'shipped'),
});

const order = toStandardSchema(isOrder);
const result = order['~standard'].validate({
  id: 'A-17',
  quantity: 0,
  status: 'open',
});

console.log(result.issues);
// ↪ [{ message: 'Expected value to be a positive number',
//      path: ['quantity'] }]
```

The last step turns the guard into a [Standard Schema][], which many form,
router and API libraries accept as it is. The issue names the property and the
one rule it broke. [Checking the Shape of Data][checking] goes further.

<!-- demo: compiler -->

## Comparing `Temporal` dates correctly

Checking one value is half of the work. Comparing two is the other half, and it
hides a bug that may be in your code today.

Node.js 26 has `Temporal`, the modern replacement for `Date`. Here is an invoice
due on New Year's Eve, and the same invoice put off by six months. Are they
equal?

```ts
import { isDeepStrictEqual } from 'node:util';

const invoice = { due: Temporal.PlainDate.from('2026-12-31') };
const postponed = { due: Temporal.PlainDate.from('2027-06-30') };

console.log(isDeepStrictEqual(invoice, postponed)); // ↪ true
```

Node.js says yes. So does `toEqual` in Jest, which means a test can pass with
the wrong date in it. Lodash makes the opposite mistake: its `isEqual` calls two
copies of the same date different.[^versions]

A `Temporal` object keeps its value where ordinary code cannot see it. A
comparison that only looks at properties finds none, and one empty object looks
just like another. Nothing throws and nothing warns. The answer is wrong, and
the program continues as if it were right.

The mistake is easy to miss. Our own comparison made it too, until we found and
fixed it days before this release. `isDeepEqual` now asks the date itself:

```ts
import { isDeepEqual } from '@openinf/assert';

const invoice = { due: Temporal.PlainDate.from('2026-12-31') };
const copy = { due: Temporal.PlainDate.from('2026-12-31') };
const postponed = { due: Temporal.PlainDate.from('2027-06-30') };

console.log(isDeepEqual(invoice, copy)); // ↪ true
console.log(isDeepEqual(invoice, postponed)); // ↪ false
```

<!-- demo: dates -->

It does the same for maps, sets, errors, typed arrays and objects that contain
themselves. That is the rule behind every check in this release: wherever the
language allows it, look at what a value is, not at what it says it is.

## A replacement for `lodash.isequal`

`lodash.isequal` is downloaded more than 50 million times a week, and it is
deprecated. The notice npm prints recommends `isDeepStrictEqual`, the function
in the first `Temporal` example. Browsers do not have it, and it does not
compare `Temporal` dates correctly.

`isDeepEqual` takes the same two arguments. It runs in browsers as well as in
Node.js, comes with its own types, and is about half the size: 2.2 KB against
4.1 KB, minified and compressed. [The guide][isequal] shows the switch, and
lists the unusual values on which the two disagree.

<!-- demo: size -->

## Small packages with a verifiable origin

The packages share one version but install separately, so you can take only the
ones you need, and a bundler drops whatever you do not import. All thirteen run
in Node.js and Bun. All but `@openinf/gh-file-importer`, which writes files, can
be bundled for a browser too.

Each package is published from our public repository with a signed record of the
commit and workflow it came from. Run `npm audit signatures` in your project to
check it. Our [receipts][] show what reviewed and tested the changes behind it.

## Upgrading from an earlier version

Six of these packages were on npm before, each from a repository of its own:
`util-types`, `util-errors`, `util-object`, `util-text`, `util-md-table` and
`gh-file-importer`. The other seven are new. They all start together at 3.0.0,
so one number always tells you which versions belong together.

If you use one of the six, this is what to know first:

- Node.js 22.12 or newer is required, and the types need TypeScript 6 or newer.
  [Where the SDK Runs][runs] has the compiler settings they expect.
- Each package is imported from its root. Both `import` and `require` work.
- The guards in `util-types` no longer trust `Symbol.toStringTag`, so an object
  that only claims to be a `Map` is refused.
- `deepMerge` and `omit` skip `__proto__`, `constructor` and `prototype`, so
  parsed JSON can no longer replace the prototype of the object it is merged
  into.
- Several methods of `gh-file-importer` have new names, and it refuses to write
  outside the folder you give it.

The changelog below has the rest, including every renamed method. If you are
coming from another library, there are guides for [Lodash][], [es-toolkit][] and
[`@sindresorhus/is`][is].

## Get started

OpenINF SDK 3.0 is available on npm today:

```bash
npm install @openinf/util @openinf/assert
```

The [API reference][reference] covers every export, and our build runs the
examples in it. If a guard ever gives you the wrong answer, that is a bug, and
[we want to hear about it][issues].

If a coding agent writes some of your code, [tell it about the SDK][agent]. The
guide has a few lines to paste into `AGENTS.md`.

## Our commitment to stability

Software that others build on has to change predictably. From here on, the
packages follow [semantic versioning][semver]. An export marked `@experimental`
may still change in any release, and one marked `@deprecated` keeps working
until the next major release at the earliest. Nothing in 3.0 carries either
mark.

OpenINF SDK 3.0 is the most capable and most carefully tested software we have
released, and the foundation for everything we build next. We are excited to see
what you build on it. Welcome to OpenINF SDK 3.0!

[^versions]:
    Checked on 28 December 2026 with Node.js 26.15.1, Jest 30.5.2 and Lodash
    4.18.1.

<!-- prettier-ignore-start -->
<!-- LINK LABEL DEFINITIONS - START -->

[agent]: https://open.inf.is/docs/sdk/guides/using-it-with-an-agent/
[ci]: https://github.com/OpenINF/sdk/actions/workflows/ci.yml
[checking]: https://open.inf.is/docs/sdk/guides/checking-data/
[es-toolkit]: https://open.inf.is/docs/sdk/guides/moving-from-es-toolkit/
[examples]: https://github.com/OpenINF/sdk/blob/main/tools/check-examples.js
[guards]: https://github.com/OpenINF/sdk/blob/main/tools/check-guard-expectations.mts
[is]: https://open.inf.is/docs/sdk/guides/moving-from-is/
[isequal]: https://open.inf.is/docs/sdk/guides/replacing-lodash-isequal/
[issues]: https://github.com/OpenINF/sdk/issues
[Lodash]: https://open.inf.is/docs/sdk/guides/moving-from-lodash/
[octoverse]: https://blog.github.com/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/
[receipts]: https://open.inf.is/receipts/sdk/
[reference]: https://open.inf.is/docs/sdk/
[releasing]: https://github.com/OpenINF/sdk/blob/main/RELEASING.md
[runs]: https://open.inf.is/docs/sdk/guides/where-it-runs/#typescript
[semver]: https://semver.org
[Standard Schema]: https://standardschema.dev

<!-- LINK LABEL DEFINITIONS - END -->
<!-- prettier-ignore-end -->
