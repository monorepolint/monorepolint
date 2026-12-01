---
"monorepolint": minor
"@monorepolint/internal-mrl-config": patch
---

The `monorepolint` package now ships the entry points its docs use. `import * as Rules from "monorepolint/rules"` works, as do `monorepolint/config`, `monorepolint/core` and `monorepolint/utils`, which re-export the matching `@monorepolint/*` package. `import type { ConfigFn } from "monorepolint"` gives the config types. Before, the package contained no code, so these imports failed to resolve.

`monorepolint` no longer depends on `@monorepolint/internal-mrl-config`, this repo's own lint config. That package is now private and is no longer published.
