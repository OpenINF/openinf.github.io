**OpenINF**

***

# OpenINF API reference

This reference covers the public API of all thirteen OpenINF packages. It is
generated from the same TypeScript source and JSDoc comments that ship in each
release, so a symbol's signature and its documentation always describe the same
version.

## Start with a package

Choose a package from [the package index](packages.md), then use its module page
to find the exported functions, types, classes, and variables it provides.

Most applications begin with `@openinf/util` for general guards, validators, and
assertions. Use `@openinf/util-core` directly when its foundational types and
predicates are all you need.

## Versioning

All thirteen packages share one release version, so a signature found under one
package describes the same release as every other page here. The version is in
the address of this page, and every release keeps the reference it was published
with: a link into an older version keeps describing that version rather than
following the latest source.

## What you can rely on

Everything in this reference is stable unless its page says otherwise. The
packages follow [semantic versioning](https://semver.org), so code that uses
what is stable keeps working until the next major release. Two labels say
otherwise:

- **Experimental** means that the design is not settled. It may change or be
  removed in any release, minor and patch releases included.
- **Deprecated** means that there is something better, which the page names. It
  keeps working until the next major release at the earliest.

Your editor shows the same labels, because they are written in the doc comments
that ship with the types.

## Need help

For installation, guides, and the reference for other releases, see
[the SDK documentation](https://open.inf.is/docs/sdk/). For how to ask a
question or report a problem, see
[support](https://open.inf.is/docs/dev/faq/support/).
