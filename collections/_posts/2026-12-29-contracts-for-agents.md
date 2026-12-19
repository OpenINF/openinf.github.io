---
title: 'An Experiment: Contracts for Agents'
author: DerekNonGeneric
category: experiment
excerpt:
  An agent that calls a tool can send anything. A contract is a table of rules
  that people can read, and the same table tells the agent what to send, checks
  what it sends, and explains what went wrong in the same words. Try it below.
---

AI agents now call tools all day: they open tickets, move money, and change
files. When an agent gets the input wrong, the tool usually rejects it with an
error written for programmers, and the agent guesses again. Sometimes the tool
doesn't reject it at all, and the wrong call simply runs. We have been building
something in the OpenINF SDK that stops a bad call before it runs and says why
in the same words the rules were written in. We call it a **contract**. It is an
experiment, and the package behind it is not released yet.

A contract is a table of rules that people can read. The same table does three
jobs. It tells the agent what to send, it checks what the agent sends, and it
explains what went wrong in the same words the agent was given.

## Try it

The table below is a contract for a refund tool, and under it is a tool call an
agent might send. Change either one and the checks run again, right here in your
browser. Start with **First try**, then see how **Fixed** answers each problem.

{% include 'contract-check.liquid' %}

## Watch a real agent

This is the same contract with a real model on the other end. The model gets the
task in plain English and one tool, `refund`, and it has to write the tool call
itself. Every call is checked against the contract before the tool would run.
When a call breaks a rule, the tool does not run, and the model gets the
sentences back and writes a new call. Nothing corrects the call for it, and the
refund tool is pretend, so nothing is refunded.

{% include 'contract-run.liquid' %}

## One table, three jobs

Most tools describe their input with a schema, and a schema is written for
programs. When an agent breaks it, the error says something like
`/amount: must be integer`. A person has to translate that, and so does the
agent.

A contract starts from the sentence instead. Each row is a value and a rule in
plain words, and the rule compiles into a check. Read back, the table gives the
sentences the agent is told before it acts. When an answer breaks a rule, the
error names that rule in those same words, with a code a program can test for.

There is no second copy of the rules to drift out of date. The instruction, the
check and the error come from one table, which can sit in a repository's
`AGENTS.md` file and go through code review like anything else.

## Where the words come from

The SDK already has guards: small checks such as `isSafeInteger` and
`isPositive`. Each guard carries a short sentence that says what it expects.
When guards are joined, their sentences are joined too:

```ts
import { and } from '@openinf/util-core';
import { isPositive, isSafeInteger } from '@openinf/util-number';

const isAmount = and(isSafeInteger, isPositive);

isAmount(12); // true
isAmount(0); // false
isAmount.expectation(); // 'be a safe integer and be a positive number'
```

That is where the wording in the example above comes from. A contract is a set
of guards with names, built from a table:

```ts
import { fromTable } from '@openinf/contract';

const refund = fromTable('refund', table);

refund.describe(); // the sentences, for the agent's instructions
refund.check(answer); // every rule the answer breaks
refund.assert(answer); // throws ERR_INVALID_PROPERTY_VALUE
```

## Safe with hostile input

The answer comes from a model, so it is untrusted input. The checks only read
plain data. They never run code hidden in the answer, such as a getter, and they
give the same verdict for objects made in another frame or realm. A rule that
throws counts as broken. Every table is checked when it compiles, and an unknown
rule word or a missing column is an error, not a rule that is silently skipped.

## What comes next

The `contract` package is unreleased. Its code is in an [open pull
request][sdk-pr] on the SDK, and it is not on npm. What we learn from this
experiment decides what happens next: if contracts prove useful, the package
ships in a future SDK release, and if they don't, we drop the idea. If it ships,
these are the next steps we have in mind:

- Libraries that accept a [Standard Schema][] can use a contract as it is, and
  the package comes with a proxy that checks every call to a tool server built
  on the [Model Context Protocol][]. Next is making that proxy easy to add to
  the agent tools people already use.
- We want to measure whether agents fix their mistakes in fewer tries when the
  error names the rule in plain words than when they get a schema error. We plan
  to publish the numbers either way.
- We want shared contracts for common tools, written once and reviewed in the
  open, that any project can pull in.

If you build tools for agents, try the example above with your own rules and
tell us what breaks. Issues and ideas are welcome on the [SDK repository][].

[Model Context Protocol]: https://modelcontextprotocol.io/
[SDK repository]: https://github.com/OpenINF/sdk/issues
[sdk-pr]: https://github.com/OpenINF/sdk/pull/166
[Standard Schema]: https://standardschema.dev/
