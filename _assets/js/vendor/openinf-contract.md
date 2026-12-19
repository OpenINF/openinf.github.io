## openinf-contract.min.js

A browser build of the `contract` package in
[OpenINF/sdk](https://github.com/OpenINF/sdk) (`packages/contract`) and the SDK
packages it uses, bundled into one ES module for the live contract example
(`_includes/contract-check.liquid`). The package is a prototype and is not
on npm yet. Once it is, the portal should install it and bundle it at build time
instead of keeping this copy.

It was built with esbuild (`--bundle --minify --format=esm
--platform=browser`) from the package's ESM build, which leaves out the
Node.js-only proxy.
