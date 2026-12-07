---
title: A Bigger Vision for OpenINF
author: DerekNonGeneric
category: meta
excerpt:
  Machines now help write a large share of the world's software, and almost
  nobody can prove who or what wrote it, what checked it, or who answers for it.
  OpenINF is going to build open, checkable receipts for AI-made work, on top of
  the SDK we are about to ship.
---

OpenINF's [vision][] has always been about information: helping the open source
community aggregate, curate, disseminate, and apply it. This year it became
clear to me which information matters most right now, and which almost nobody is
keeping.

Software is increasingly written with machines. For any given change, we are
losing track of three things: **what made it, what checked it, and which person
answers for it.** OpenINF is going to keep that record. We are building
**receipts for AI-made work**: small, signed records that travel with code and
releases, and that anyone can verify.

This post makes the case, explains how it works, and says plainly what changes
in OpenINF and what does not.

## The ground moved in 2026

The numbers from this year are hard to argue with.

- **Agents now start a large share of the work.** According to GitHub's
  [Octoverse 2026][], 17% of pull requests started with an agent in March. By
  September it was more than 40%, about 110 million pull requests that month
  alone.
- **Maintainers are absorbing the cost.** In a [Linux Foundation survey][] of
  234 contributors and maintainers, maintainers of large projects estimated that
  close to a third of the changes in their queue are low quality or
  AI-generated. About a quarter of maintainers have no check in place for
  AI-assisted code. One contributor in five never mentions AI involvement at
  all.
- **Projects are closing doors.** curl [shut down its bug bounty][curl] in
  January to stop a flood of AI-generated reports. Others now auto-close outside
  pull requests or ban AI contributions outright.

None of this means AI-assisted code is bad. Much of it is good, and more of it
will be. It means the old way of extending trust has broken: reading every line,
knowing every contributor, and taking people at their word.

## A label is a claim, not proof

The most telling event of the year was a small one. In January 2026 the Linux
kernel documented an `Assisted-by:` tag for patches made with AI tools. In
October its maintainers [agreed to deprecate it][kernel]. The reasons given were
that not everyone follows it, that it works as free advertising for AI vendors,
and that it was unclear what the project gained from collecting it. Linus
Torvalds put the principle simply: what matters is that people understand their
code, whatever tools they used. Laurent Pinchart disagreed, arguing that rules
set expectations even when some people break them.

I think both of them are right, and the disagreement shows exactly what is
missing. A line of text that anyone can type, or leave out, cannot carry the
weight either side wants to put on it. It cannot prove that anyone understood
the code, and it cannot enforce an expectation. Disclosure that depends on
confession will be ignored.

The broader supply chain learned the same lesson the hard way. On 4 August 2026,
a [Shai-Hulud worm wave][shai-hulud] took over one npm maintainer's account and
pushed malicious releases through that maintainer's own GitHub Actions workflow.
npm generated a perfectly valid provenance attestation for each one. As
VentureBeat put it, "The worm did not forge that signature. It earned it."
Today's provenance proves _where_ a package was built. It says nothing about
_who approved it_ or _what was checked_ before it shipped.

The problem is not limited to code. A two-year roadmap for autonomous science
from [Oak Ridge National Laboratory][ornl] states it plainly: "We can now
generate candidate discoveries faster than we can verify them." Its answer is
what it calls _disclosure-by-construction_: AI contributions recorded
automatically, as a by-product of the work, instead of self-reported.

That phrase is the whole idea. The record has to be produced by the process, not
by the person.

## What we learned by doing it the hard way

OpenINF's repositories have run on unusually strict rules for AI-assisted work:

- Every commit made with an AI tool says so in an `Assisted-by:` trailer.
- Every commit carries a human's [Developer Certificate of Origin][dco]
  sign-off, and an AI tool may never sign off.
- Every pull request lands as a single commit through a merge queue, and only
  after an independent AI review and the full set of checks.
- Changes are audited, and the code is regularly put through security scans.

That process has caught real bugs, and I am proud of it. But I have to be honest
about its weak point: our `Assisted-by:` trailer is the same typed line the
kernel just walked away from. Our _process_ is sound. Our _proof_ is not. We can
tell you that every one of those steps happened, but you have to take our word
for it.

Receipts fix that, and they are what OpenINF is going to build next.

## What a receipt is

A receipt is a small, signed record attached to one piece of work. It answers
four questions:

- **What is this?** The exact commit or release tarball, identified by hash.
- **How was it made?** The human author, plus any agent and model the process
  can identify.
- **What checked it?** The reviews, tests, and scans that ran, with their
  verdicts.
- **Who answers for it?** The verified identity of whoever signed for it.

There are two kinds:

- **Change receipts** are issued when a pull request lands. They back the
  honor-system trailer with a record produced by the merge itself: which reviews
  and checks ran, and who signed for the result. When an agent works through the
  pipeline, as coding agents that open pull requests do, the receipt names it
  automatically.
- **Release receipts** are issued when a package is published. They record what
  was checked before it shipped, signed by the release workflow. A project can
  also require a second maintainer to sign each release with their own identity,
  and verifiers then reject any release without that signature, so that a
  release pushed out from one stolen account fails verification for anyone who
  checks. A release that skipped those steps, as the worm's did, arrives without
  that approval, and anyone can notice.

Receipts cannot prove that no AI was involved. Text pasted from a chat window
looks like any other text, and no tool can tell the difference. They do not need
to. What a receipt records, under signatures anyone can check, is the part that
matters: who answers for the work and what checked it.

The design follows four principles:

1. **Automatic.** Contributors take no extra step. If a receipt needs a
   confession, it will go the way of the kernel's tag.
2. **Accountability, not prohibition.** Receipts do not ask anyone to avoid a
   tool. They record which named person stood behind the work and which checks
   ran, each signed by whoever vouches for it. That keeps the focus where
   Torvalds puts it, on the person rather than the tool, and makes it checkable.
3. **Neutral.** Tools are recorded in a structured field for auditors, not
   advertised in commit messages. OpenINF favors no AI vendor and sells no model
   and no code review.
4. **Open.** The format, the verifier, and the GitHub Action are MIT licensed. A
   record of trust nobody can inspect is not worth much.

## How the ledger works, and why it is not a blockchain

Every receipt also lands in a public ledger, so that nobody can quietly rewrite
or remove one afterward, including us. The ledger uses proven infrastructure
that already secures much of the internet:

1. **Receipts use the [in-toto][] attestation format,** the supply-chain
   standard npm provenance and SLSA are already built on.
2. **Signing needs no keys to manage.** [Sigstore][]'s keyless signing ties a
   signature to a GitHub identity or workflow through a short-lived certificate.
3. **Receipts live in the repository itself,** so every clone carries its own
   history of receipts.
4. **Each signature is recorded in a public transparency log,** an append-only
   Merkle tree of the same kind that underpins Certificate Transparency for
   HTTPS. Anyone can prove that a receipt is in the log, and no one can remove
   one.
5. **Anyone can verify.** A single command checks a repository or a package
   against its receipts and explains any failure in plain words. Each receipt's
   signature and its place in the log can be checked offline. Each receipt also
   names the one before it, so a repository's receipts form a chain. Confirming
   that you have the latest history, and not an older copy someone swapped in,
   is the one step that needs a connection: the verifier asks the log for the
   newest receipt issued for that repository and checks that your copy ends
   there. That step trusts the log to answer honestly, the same trust
   Certificate Transparency places in its logs and the independent monitors that
   watch them.

A receipt is only as trustworthy as whoever signed it. A workflow's signature
says what that workflow reports; a person's signature says what that person
vouches for. That is why the approvals that matter most are signed by people,
with their own identities, and not by automation alone.

People reasonably ask whether this means a blockchain. It does not, and that is
deliberate. A blockchain solves a hard problem: getting strangers to agree on
the order of events without any trusted operator, paid for with mining or
staking, tokens, and fees. Receipts need something simpler: tamper evidence.
Transparency logs give that without any of the cost, and git has always been a
chain of hashes anyway. There will be no OpenINF token.

## Built on the SDK we are about to ship

This is not a pivot away from the work so far. It is the reason for it. The
OpenINF SDK's thirteen small packages turn out to be most of the toolkit a
receipt verifier needs, and the tooling around it already does most of the
checking a release receipt should prove.

- **Rejecting malformed receipts:** the runtime guards in `util-core`,
  `util-string`, and `util-date`, with diagnostics from `util-errors`.
- **Reading disclosure and sign-off trailers:** the commit message validator
  that every OpenINF repository already runs.
- **Refusing to land work until it passes:** the merge queue's landing and
  verification tasks, which today refuse to land a change while any check is
  pending or failing, and will learn to require recorded reviews too.
- **Policies maintainers can actually read:** `util-md-table`, so a policy can
  be a Markdown table in `AGENTS.md` or `CONTRIBUTING.md`.
- **One policy across many repositories:** `gh-file-importer`, which pulls files
  from other GitHub repositories.
- **Recording how a release was tested:** the SDK's release checks, which
  install each package from its real tarball, run it on three Node.js versions,
  check its published types, and run every documented example.

A verifier exists to say no to hostile input, precisely and with a clear reason.
That is what a library of exact runtime checks and Node.js-style errors is for.
The SDK gives receipts a tested foundation, and receipts give the SDK a purpose
beyond saving someone a few lines of code.

## Standards, not a walled garden

Others have noticed the same gap. The in-toto project has open proposals for
recording AI authorship and review, at the level of a whole change and of
[individual lines][in-toto-604]. Nothing has settled yet. OpenINF will build on
in-toto and contribute to those efforts rather than invent a competing format. A
receipt is only useful if everyone can read it.

## What changes, and what does not

What changes:

- The commit message validator, today copied by hand into each of our three
  repositories, moves into the SDK as a package of its own.
- The merge queue becomes a reusable gate that refuses to land a change until
  its reviews and checks are recorded, then issues its receipt.
- This portal will host the receipt specification, the verifier's documentation,
  and a way to browse the ledger.
- OpenINF's own repositories will be the first to issue receipts for every merge
  and every release.

What does not change:

- The SDK launches as planned, under the MIT license, with the same packages.
- AI-assisted contributions stay welcome, under the same rules. The
  `Assisted-by:` trailer is still required; the receipt adds proof beside it.
- OpenINF is not building another AI code reviewer. Independent reviewers do
  that job well. A receipt records their verdict.
- There is no blockchain and no token.

## What comes next

1. A draft receipt specification, shared with the in-toto community for
   feedback.
2. Receipts issued for every merge and release in OpenINF's own repositories.
3. A verifier anyone can run against any repository or package.
4. A small group of outside projects running receipts in practice.

After code, the same record fits anywhere AI produces work that people need to
rely on: research results, data, and reference knowledge. Those are the places
where, as the Oak Ridge roadmap says, verification has become the bottleneck.

Machines are going to write more of the world's software every year. That is not
the problem. The problem is that we are losing track of who stands behind it.
Receipts are how we keep track.

If you maintain an open source project and are tired of taking AI-assisted work
on faith, I would like to hear from you. Find us on [GitHub][], and watch this
space.

<!-- prettier-ignore-start -->
<!-- LINK LABEL DEFINITIONS - START -->

[curl]: https://www.theregister.com/security/2026/01/21/curl-shutters-bug-bounty-program-to-stop-ai-slop/5063039
[dco]: https://developercertificate.org/
[GitHub]: https://github.com/OpenINF
[in-toto]: https://in-toto.io/
[in-toto-604]: https://github.com/in-toto/attestation/issues/604
[kernel]: https://www.theregister.com/ai-and-ml/2026/10/14/linux-kernel-devs-drop-obligatory-confession-of-ai-tool-usage/5303140
[Linux Foundation survey]: https://www.helpnetsecurity.com/2026/10/26/linux-foundation-open-source-ai-slop/
[Octoverse 2026]: https://blog.github.com/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/
[ornl]: https://arxiv.org/pdf/2607.12113
[shai-hulud]: https://venturebeat.com/security/the-shai-hulud-npm-worm-didnt-fake-its-security-check-it-earned-a-legitimate-one
[Sigstore]: https://www.sigstore.dev/
[vision]: https://open.inf.is/about/vision/

<!-- LINK LABEL DEFINITIONS - END -->
<!-- prettier-ignore-end -->
