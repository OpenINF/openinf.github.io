# cspell:ignore VERCEL
# The ignored build step on Vercel: exit 0 skips the build, exit 1 runs it.
# Any other code fails the deployment, so every path ends in one of the two.
# A redeploy of the same commit is a deliberate rebuild, so it always builds.
prev="$VERCEL_GIT_PREVIOUS_SHA"
if [ -n "$prev" ] && [ "$prev" != "$VERCEL_GIT_COMMIT_SHA" ] &&
  git cat-file -e "$prev^{commit}" 2>/dev/null &&
  git diff --quiet "$prev" HEAD -- . ../../_assets/js/vendor/openinf-contract.min.js; then
  exit 0
fi
exit 1
