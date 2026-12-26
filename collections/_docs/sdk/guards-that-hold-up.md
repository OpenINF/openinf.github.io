---
title: Guards That Hold Up
key_point: The values that fool other checks, and how the SDK answers them.
description: >-
  How OpenINF tells apart Maps with different contents, recognizes dates from
  any context, and answers safely even when a value is broken.
---

A guard earns its place on the day an odd value arrives. OpenINF guards are
built for that day: they look at what a value is, not at what it says it is, and
they answer instead of throwing.

Every example here runs as written. The answers from other libraries come from
their newest releases on 25 December 2026.

## See the change inside a Map

```ts
import equal from 'fast-deep-equal';
import { isDeepEqualTo } from '@openinf/assert';

const before = new Map([['role', 'viewer']]);
const after = new Map([['role', 'admin']]);

isDeepEqualTo(before)(after); // ↪ false
equal(before, after); // ↪ true
```

A viewer became an admin, and the default import of `fast-deep-equal` reports
that nothing changed. It compares maps only through a second import,
`fast-deep-equal/es6`, which you have to know to ask for. `isDeepEqualTo`
compares maps, sets, dates, errors and typed arrays by what they hold, with
nothing extra to remember.

It also handles an object that contains itself, where both imports of
`fast-deep-equal`, dequal and Remeda throw:

```ts
import { isDeepEqualTo } from '@openinf/assert';

const first: Record<string, unknown> = { name: 'root' };
first.parent = first;

const second: Record<string, unknown> = { name: 'root' };
second.parent = second;

isDeepEqualTo(first)(second); // ↪ true
```

## Recognize a date from anywhere

```ts
import { runInNewContext } from 'node:vm';
import { isDate as isDateEsToolkit } from 'es-toolkit';
import { isDate } from '@openinf/util-date';

const date: unknown = runInNewContext('new Date()');

isDate(date); // ↪ true
isDateEsToolkit(date); // ↪ false
```

Every iframe and every `node:vm` context has a `Date` of its own. OpenINF
recognizes a real date from any of them. es-toolkit and Remeda refuse it.

## Turn away the impostors

```ts
import is from '@sindresorhus/is';
import { isMap } from '@openinf/util-types';

const fake: unknown = Object.create(Map.prototype);

isMap(fake); // ↪ false
is.map(fake); // ↪ true
```

This object inherits from `Map` and holds nothing, so calling `get` on it
throws. OpenINF turns it away. es-toolkit, Lodash, `@sindresorhus/is` and
is-what all accept it as a map.

## Always get an answer

```ts
import { isPlainObject as isPlainObjectLodash } from 'lodash-es';
import { isPlainObject } from '@openinf/util-object';

const { proxy, revoke } = Proxy.revocable({}, {});
revoke();

isPlainObject(proxy); // ↪ false
isPlainObjectLodash(proxy); // throws a TypeError
```

A guard is there to answer a question about a value nobody trusts yet, so it
should never be the thing that crashes. `isPlainObject` says `false` to a
revoked proxy, where the same check in es-toolkit, Lodash, `@sindresorhus/is`,
Remeda and is-what throws.

## Get the reason along with the answer

```ts
import { assertValue } from '@openinf/assert';
import { isPositiveInteger } from '@openinf/util-number';

assertValue(isPositiveInteger, 0, 'amount');
// AssertionError: Expected “amount” to be a positive integer but received: 0
```

The guard already knows what it expects, so the error can say it. You write no
message, and the message can't drift away from the check.
