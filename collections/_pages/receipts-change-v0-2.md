---
title: Change Receipt, Version 0.2
permalink: /receipts/change/v0.2/
layout: deep-page
description: The predicate of a signed record of how a commit landed.
body_classes:
  - doc-page
  - receipts
---

A change receipt is a signed record of how one commit landed on a branch: the
pull request it came through, the checks that ran on it, the reviews it got, and
the trailers its message declares. The checks and reviews are the ones GitHub
reports when the receipt is built, which can be later than the merge; the
`observedAt` field says when. A receipt is an [in-toto statement][] whose
`predicateType` is this page's address:

```text
https://open.inf.is/receipts/change/v0.2
```

Receipts are signed with [Sigstore][] keyless signing by a GitHub Actions
workflow and logged to the public [Rekor][] transparency log. GitHub stores them
as [artifact attestations][]. The [change receipts][] pages show each receipt's
fields once its signature has been checked, for every OpenINF repository that
signs them.

## Subject

The statement has one subject: the commit object, exactly as
`git cat-file commit <sha>` prints it, hashed with SHA-256. Sigstore signs only
SHA-256 and SHA-512 digests, and git names commits with SHA-1, so the receipt
hashes the object itself. The object names its tree and its parents, so the
digest pins the history beneath the commit, but only as firmly as git's own
SHA-1 names for that tree and those parents do: it gives the rest of the history
no SHA-256 protection of its own. The subject's name is the commit's URL on
GitHub.

## Predicate

The predicate keeps its facts apart by where they come from:

- The pull request, the check runs and statuses, the automated review and the
  reviews are what GitHub reported to the signing workflow, so the signature
  vouches that GitHub said them.
- The `commit` fields are read from the commit object. The signature covers
  them, but its author, committer and subject are whatever the commit says,
  which GitHub does not check.
- `checks.passed` and `checks.reason` are the workflow's own verdict over the
  checks GitHub reported, and `checks.treeMatched` is its own comparison.
- What sits under `declared` is copied from the commit message and is only what
  its author typed.
- Where GitHub leaves a value out, the workflow writes a stand-in, and a
  stand-in is the workflow's, not GitHub's: `ghost` for a review with no user,
  and an empty string for a pull request with no merge time or merger, a check
  run with no app or URL, or a review with no commit or time. A `ghost` login
  names no reviewer.

The predicate's fields are:

- `repository`: the repository, as `owner/name`.
- `commit`: the landed commit's SHA, tree, parents, author, committer and
  subject.
- `pullRequest`: the pull request the commit landed through, or `null`.
- `checks`: the checks that ran on the pull request's last head commit.
- `aiReview`: the automated reviewer's check on that commit, or `null`.
- `reviews`: every submitted review on the pull request, by submission time,
  leaving out replies.
- `declared`: the commit message's trailers, as git parses them.
- `observedAt`: when the workflow finished reading these facts, as an ISO 8601
  time. They are read one request after another, so each fact is older than this
  by however long the later requests took, with no fixed bound.

### `pullRequest`

The pull request whose merge commit is the landed commit. A pull request that
only contains the commit does not count. The field is `null` when the commit did
not land through one.

- `number`, `url`: which pull request it was.
- `title`, `author`: its title and the login that opened it.
- `baseRef`: the branch it merged into.
- `headSha`: the last commit on the pull request, which its checks ran on.
- `headTree`: the tree SHA of `headSha`, or `null` when unavailable. Added as an
  optional field inside version 0.2; earlier receipts omit it.
- `mergedAt`: when it merged.
- `mergedBy`: the login that merged it, such as the commit queue's app.
- `landingRequestedBy`: who last applied the commit queue label before it
  merged, or `null`. This is whoever applied the label, even if the queue did
  not land it on that request. GitHub times events to the second, so a label
  applied in the same second as the merge counts, and the time alone cannot say
  which came first.

### `checks`

A squash commit is new when it lands, so no check ran on it before it landed.
Checks may run on it afterwards, but the receipt does not record them: the
checks recorded are the ones on the pull request's last head commit.

- `sha`: the commit the checks ran on, or `null` without a pull request.
- `treeMatched`: whether `pullRequest.headTree` equals `commit.tree`, or `null`
  when there is no pull request or either tree SHA is missing. When `true`, the
  pull request's code is byte-for-byte what landed, within Git's SHA-1 limits.
  When `false`, it is usually because other changes landed first, and the checks
  may not have run on that exact combination. Added as an optional field inside
  version 0.2; earlier receipts omit it.
- `passed`: whether every check and status passed. A check run passes when it
  finished as `success`, `neutral` or `skipped`, and a status passes when its
  state is `success`. A run still going, or a status still pending, does not
  pass. Always `false` without a pull request, and `false` when GitHub reported
  no checks or statuses other than the commit queue's own check, which the
  verdict leaves out.
- `reason`: why not, or an empty string when they passed. It is
  `no pull request` without one, and `GitHub reported no checks` when nothing is
  left once the queue's check is set aside.
- `runs`: the check runs, one for each app and check name.
- `statuses`: the commit statuses, each a `context` and a `state`.

Each run records `id`, `name`, `app`, `status`, `conclusion`, `url`, `startedAt`
and `completedAt`. A re-run leaves the run it replaced on the commit, so `runs`
keeps one run for each app and check name: the one that started last. Two runs
that started in the same second are told apart by id. A run with no start time,
such as one still queued, is kept only when its id is higher than that of every
run that started.

The verdict leaves out the commit queue's own check, which can still be running
when the merge starts the workflow. Its run is still listed under `runs`.

### `aiReview`

The automated reviewer's check on the pull request's last head commit, as GitHub
reported it: `reviewer` (the app), `check` (the check's name), `conclusion`,
`completedAt` and `url`. The same app can report other checks, such as a
security scan, so the receipt matches both the app and the check name. The field
is `null` when that check did not run. A check that is here but still running,
or that did not succeed, does not show a finished review: read its `conclusion`.

### `reviews`

Each review records `login`, `state`, `commitId` and `submittedAt`, and
`onPullRequestHead`, which says whether the review was left on the pull
request's last head commit. Pending reviews are left out.

Replies are left out too. GitHub files each answer in an inline thread as a
review of its own, so a review counts as a reply when its state is `COMMENTED`,
it has no text of its own, and it holds at least one inline comment, every one
of which answers an earlier comment. A review that starts a thread, or says
anything in its own text, is kept.

Reviews are sorted by `submittedAt`, oldest first. A review GitHub gave no time
has an empty `submittedAt` and sorts before the rest, in the order GitHub listed
it, so its real place among them is not known.

### `declared`

`trailers` lists the commit message's trailers in order, each as a `token` and a
`value`, the way `git interpret-trailers --parse` reads them. An `Assisted-by:`
line here is what the author declared, not a fact the workflow checked.

## Verifying

To check the receipt for a commit on the portal's `live` branch, run this in a
clone that has the commit, with the [GitHub CLI][] signed in. Set `sha` to the
commit's full SHA first:

```bash
sha=0000000000000000000000000000000000000000 # the commit to check
repo=OpenINF/openinf.github.io
commit_file="$(mktemp)"
git cat-file commit "${sha}" > "${commit_file}"
gh attestation verify "${commit_file}" \
  --repo "${repo}" \
  --predicate-type https://open.inf.is/receipts/change/v0.2 \
  --signer-workflow "${repo}/.github/workflows/change-receipt.yml" \
  --source-ref refs/heads/live
```

That command only says whether the signature holds. To read the facts the
receipt signed, add `--format json` and print each verified predicate:

```bash
gh attestation verify "${commit_file}" \
  --repo "${repo}" \
  --predicate-type https://open.inf.is/receipts/change/v0.2 \
  --signer-workflow "${repo}/.github/workflows/change-receipt.yml" \
  --source-ref refs/heads/live \
  --format json \
  --jq '.[].verificationResult.statement.predicate'
```

A commit run through the workflow twice has two receipts, so this can print more
than one predicate. The signature proves which workflow wrote a predicate, not
that the facts in it are true.

Each push to `live` gets a receipt for its newest commit only. The commit queue
lands one commit per push, so that is normally every commit. A commit that
arrived with others in one push has no receipt until someone with write access
runs the workflow by hand for it, with `sha` and `repo` set as above. So does a
commit that landed before this workflow existed, and a commit whose run failed
before it signed; a run that failed only after signing, while uploading its
files, already left a receipt, so verify first and run it again only if that
fails:

```bash
gh workflow run change-receipt.yml --repo "${repo}" --ref live \
  -f commit="${sha}"
```

## Versions

A change to what a field means, or a field taken away, gets a new version and a
new address. New fields can be added within a version, so readers should ignore
fields they do not know.

Version 0.2 differs from [version 0.1][] in one way: `reviews` leaves out
replies.

<!-- BEGIN LINK DEFINITIONS -->

[version 0.1]: https://open.inf.is/receipts/change/v0.1/
[change receipts]: https://open.inf.is/receipts/
[artifact attestations]:
  https://docs.github.com/en/actions/concepts/security/artifact-attestations
[GitHub CLI]: https://cli.github.com/
[in-toto statement]:
  https://github.com/in-toto/attestation/blob/main/spec/v1/statement.md
[Rekor]: https://docs.sigstore.dev/logging/overview/
[Sigstore]: https://www.sigstore.dev/

<!-- END LINK DEFINITIONS -->
