---
title: Here We Are
author: DerekNonGeneric
category: meta
updated: 2026-12-28
excerpt: >-
  OpenINF started with a question about how open source developers work with
  information. This is where it came from, what we care about, and what we hope
  to make of it.
---

Every project has to introduce itself at some point. This is our first post, so
it seems right to use it to say what OpenINF is, where it came from, and what we
hope to make of it.

## The question

OpenINF started with a question: how can we help open source developers
aggregate, curate, disseminate, and apply information more effectively?

Those are four long words for things developers do every day.

- Aggregating is gathering. The answer you need is rarely in one place: part of
  it is in a README, part in an old issue, and part in the source of a project
  that somebody else maintains.
- Curating is choosing. Someone has to decide what is right, what is out of
  date, and what was never true.
- Disseminating is sharing. What is left has to reach the people who need it, in
  words they can follow.
- Applying is using. In the end a bug gets fixed, a decision gets made, or a
  program does the right thing.

It is ordinary work, and it often goes unnoticed. But when it goes wrong,
everything built on top of it goes wrong too. We went looking for tools to help
with it, did not find the ones we had in mind, and began to make them.

## The name

INF is a recursive backronym: it stands for **INF's Not Finished**. The I in INF
stands for INF, which stands for INF's Not Finished, and so on, _ad infinitum_.

It suits a project about information, which is never finished either. There is
always something to add, to check again, or to put right. And _inf_ happens to
be how many programming languages write infinity.

The "open" is the invitation to help.

## Where we started

We started small. The first things we made were six TypeScript packages,
published on npm in January 2021. They do work that most programs have to do
somewhere: checking that a value is what it should be, reporting an error
clearly, reading a Markdown table, bringing in a file from another repository.

None of that is the interesting part of a program. It is the part the rest
depends on, and we think it deserves care. Those packages were the beginnings of
the [OpenINF SDK][sdk], which has more in it now but the same aim.

## What we care about

A few ideas guide how we work. We do not always live up to them, but they are
what we measure ourselves against.

We think software should show its work. Code should be able to say what it
checked and why it said no, and a change should come with a record of how it was
made.

We like to keep things simple. We would rather make a piece that does one job
well, and that you can understand by reading it, than one that tries to do
everything.

We care about words as much as code, because an error message, a guide, or a
commit message is often the only help someone gets. We try to write each one for
the person who will read it.

And when we say open, we mean all of it: the code, the reviews behind it, the
rules we work by, and [the vision][vision] we are working toward.

We are trying these ideas on our own projects first, because that is where we
can find out what they take.

## What we hope for

We would like it to be normal to ask a piece of software how it reached its
answer, and to get a clear reply. We would like the person who maintains a small
project in the evenings to have tools as careful as anyone else's. And we would
like what one developer learns the hard way to be easy for the next one to find.

That is a lot to hope for, and we will not get there alone or all at once. The
way there is one useful thing at a time.

## What you will find here

This site is where we will write about how it goes: what we release, how it
works, and the reasons behind the choices we make. We will post when there is
something worth reading, and not on a schedule.

## Come and say hello

If our question is one you have asked too, we would like to hear from you. You
do not have to write code. Telling us that a page confused you, or that
something did not work the way you expected, is a real help.

You can find us on [Discord][discord] and [GitHub][github], and the
[contributing guide][contributing] explains how to take part when you want to.

Thank you for reading. Here we are.

<!-- prettier-ignore-start -->
<!-- LINK LABEL DEFINITIONS - START -->

[contributing]: https://open.inf.is/docs/dev/internals/contributing/
[discord]: https://discord.gg/Cgqgwu3FVR
[github]: https://github.com/OpenINF
[sdk]: https://open.inf.is/docs/sdk/
[vision]: https://open.inf.is/about/vision/

<!-- LINK LABEL DEFINITIONS - END -->
<!-- prettier-ignore-end -->
