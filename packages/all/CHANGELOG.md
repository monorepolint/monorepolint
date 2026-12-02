# monorepolint

## 0.6.0-alpha.7

### Minor Changes

- e2bff86: The `monorepolint` package now ships the entry points its docs use. `import * as Rules from "monorepolint/rules"` works, as do `monorepolint/config`, `monorepolint/core` and `monorepolint/utils`, which re-export the matching `@monorepolint/*` package. `import type { ConfigFn } from "monorepolint"` gives the config types. Before, the package contained no code, so these imports failed to resolve.

  `monorepolint` no longer depends on `@monorepolint/internal-mrl-config`, this repo's own lint config. That package is now private and is no longer published.
- 4f5562f: All packages now require Node `>=22.13` (0.5.0 declared `>=18`). Node 18 and 20 are end-of-life, and several runtime dependencies already required newer Node: `find-up@8` and `globby@16` (Node 20), `yargs@18` (`>=22.12` on the Node 22 line), `chalk@6` (Node 22) and `read-yaml-file@3` (`>=22.13`). Upgrade Node before upgrading monorepolint.

### Patch Changes

- 5ca36fe: Refresh runtime dependency ranges to their latest minor and patch releases (`tslib` 2.9.1, `chalk` 6.0.1, `yargs` 18.2.0, `semver` 7.8.6, `zod` 4.6.7, `jest-diff` 30.5.2, `glob` 14.0.6). No API changes.
- a5fabd8: Published tarballs now contain only build output (`build/js`, `build/types`, plus `bin` for the CLI), `CHANGELOG.md`, `LICENSE` and `package.json`. Sources, tests, `tsconfig.json`, `vitest.config.mjs`, `.turbo` logs, coverage reports and `tsconfig.tsbuildinfo` are no longer shipped.
- Updated dependencies [7589f8d]
- Updated dependencies [fcb7dfb]
- Updated dependencies [1c10d07]
- Updated dependencies [fcb7dfb]
- Updated dependencies [5ca36fe]
- Updated dependencies [4f5562f]
- Updated dependencies [1ef0354]
- Updated dependencies [a5fabd8]
- Updated dependencies [0ee3b7d]
- Updated dependencies [fcb7dfb]
- Updated dependencies [fcb7dfb]
- Updated dependencies [2505114]
  - @monorepolint/cli@0.6.0-alpha.7
  - @monorepolint/rules@0.6.0-alpha.7
  - @monorepolint/config@0.6.0-alpha.7
  - @monorepolint/core@0.6.0-alpha.7
  - @monorepolint/utils@0.6.0-alpha.7

## 0.6.0-alpha.6

### Minor Changes

- c1914bd: Dropping support for anything less than node 20

### Patch Changes

- Updated dependencies [c1914bd]
- Updated dependencies [5cf4a93]
- Updated dependencies [b8d9bfb]
  - @monorepolint/cli@0.6.0-alpha.6
  - @monorepolint/config@0.6.0-alpha.6
  - @monorepolint/core@0.6.0-alpha.6
  - @monorepolint/internal-mrl-config@0.6.0-alpha.6
  - @monorepolint/rules@0.6.0-alpha.6
  - @monorepolint/utils@0.6.0-alpha.6

## 0.6.0-alpha.5

### Patch Changes

- 9f6fea7: Upgraded versions to minor bumps
- Updated dependencies [9f6fea7]
  - @monorepolint/internal-mrl-config@0.6.0-alpha.5
  - @monorepolint/config@0.6.0-alpha.5
  - @monorepolint/rules@0.6.0-alpha.5
  - @monorepolint/utils@0.6.0-alpha.5
  - @monorepolint/core@0.6.0-alpha.5
  - @monorepolint/cli@0.6.0-alpha.5

## 0.6.0-alpha.4

### Patch Changes

- Updated dependencies [50b64ed]
- Updated dependencies [3883483]
  - @monorepolint/rules@0.6.0-alpha.4
  - @monorepolint/internal-mrl-config@0.6.0-alpha.4
  - @monorepolint/cli@0.6.0-alpha.4
  - @monorepolint/config@0.6.0-alpha.4
  - @monorepolint/core@0.6.0-alpha.4
  - @monorepolint/utils@0.6.0-alpha.4

## 0.6.0-alpha.3

### Patch Changes

- Updated dependencies [6a63a44]
- Updated dependencies [505f6c2]
  - @monorepolint/rules@0.6.0-alpha.3
  - @monorepolint/cli@0.6.0-alpha.3
  - @monorepolint/internal-mrl-config@0.6.0-alpha.3
  - @monorepolint/config@0.6.0-alpha.3
  - @monorepolint/core@0.6.0-alpha.3
  - @monorepolint/utils@0.6.0-alpha.3

## 0.6.0-alpha.2

### Patch Changes

- Updated dependencies [4f42aad]
- Updated dependencies [4f42aad]
- Updated dependencies [4f42aad]
  - @monorepolint/rules@0.6.0-alpha.2
  - @monorepolint/config@0.6.0-alpha.2
  - @monorepolint/utils@0.6.0-alpha.2
  - @monorepolint/core@0.6.0-alpha.2
  - @monorepolint/cli@0.6.0-alpha.2
  - @monorepolint/internal-mrl-config@0.6.0-alpha.2

## 0.6.0-alpha.1

### Patch Changes

- Updated dependencies [c57d210]
  - @monorepolint/config@0.6.0-alpha.1
  - @monorepolint/cli@0.6.0-alpha.1
  - @monorepolint/core@0.6.0-alpha.1
  - @monorepolint/internal-mrl-config@0.6.0-alpha.1
  - @monorepolint/rules@0.6.0-alpha.1
  - @monorepolint/utils@0.6.0-alpha.1

## 0.6.0-alpha.0

### Patch Changes

- Updated dependencies [8c4294d]
  - @monorepolint/config@0.6.0-alpha.0
  - @monorepolint/core@0.6.0-alpha.0
  - @monorepolint/cli@0.6.0-alpha.0
  - @monorepolint/internal-mrl-config@0.6.0-alpha.0
  - @monorepolint/rules@0.6.0-alpha.0
  - @monorepolint/utils@0.6.0-alpha.0

## 0.5.0

### Minor Changes

- 45fb496: I failed to take good notes over the last few years. Sorry.

### Patch Changes

- b024660: Internal change to how publish happens
- b024660: Internal
- Updated dependencies [b024660]
- Updated dependencies [3351fa9]
- Updated dependencies [3351fa9]
- Updated dependencies [b024660]
- Updated dependencies [45fb496]
  - @monorepolint/cli@0.5.0
  - @monorepolint/config@0.5.0
  - @monorepolint/core@0.5.0
  - @monorepolint/internal-mrl-config@0.5.0
  - @monorepolint/rules@0.5.0
  - @monorepolint/utils@0.5.0

## 0.5.0-beta.10

### Patch Changes

- Updated dependencies [3351fa9]
- Updated dependencies [3351fa9]
  - @monorepolint/config@0.5.0-beta.10
  - @monorepolint/rules@0.5.0-beta.10
  - @monorepolint/cli@0.5.0-beta.10
  - @monorepolint/core@0.5.0-beta.10
  - @monorepolint/internal-mrl-config@0.5.0-beta.10
  - @monorepolint/utils@0.5.0-beta.10

## 0.5.0-beta.9

### Patch Changes

- Internal
- Updated dependencies
  - @monorepolint/cli@0.5.0-beta.9
  - @monorepolint/config@0.5.0-beta.9
  - @monorepolint/core@0.5.0-beta.9
  - @monorepolint/internal-mrl-config@0.5.0-beta.9
  - @monorepolint/rules@0.5.0-beta.9
  - @monorepolint/utils@0.5.0-beta.9

## 0.5.0-beta.8

### Patch Changes

- b024660: Internal change to how publish happens
- Updated dependencies [b024660]
  - @monorepolint/cli@0.5.0-beta.8
  - @monorepolint/config@0.5.0-beta.8
  - @monorepolint/core@0.5.0-beta.8
  - @monorepolint/internal-mrl-config@0.5.0-beta.8
  - @monorepolint/rules@0.5.0-beta.8
  - @monorepolint/utils@0.5.0-beta.8

## 0.5.0-beta.0

### Minor Changes

- 45fb496: I failed to take good notes over the last few years. Sorry.

### Patch Changes

- Updated dependencies [45fb496]
  - @monorepolint/cli@0.5.0-beta.0
  - @monorepolint/config@0.5.0-beta.0
  - @monorepolint/core@0.5.0-beta.0
  - @monorepolint/internal-mrl-config@0.5.0-beta.0
  - @monorepolint/rules@0.5.0-beta.0
  - @monorepolint/utils@0.5.0-beta.0
