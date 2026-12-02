# @monorepolint/cli

## 0.6.0-alpha.7

### Minor Changes

- 4f5562f: All packages now require Node `>=22.13` (0.5.0 declared `>=18`). Node 18 and 20 are end-of-life, and several runtime dependencies already required newer Node: `find-up@8` and `globby@16` (Node 20), `yargs@18` (`>=22.12` on the Node 22 line), `chalk@6` (Node 22) and `read-yaml-file@3` (`>=22.13`). Upgrade Node before upgrading monorepolint.

### Patch Changes

- 7589f8d: Fix the `mrl` and `monorepolint` bins failing to start on Linux. Their shebang was `#!/usr/bin/env node --enable-source-maps`, which Linux passes to `env` as a single argument (`env: 'node --enable-source-maps': No such file or directory`). The bins now use `#!/usr/bin/env node` and enable source maps at runtime with `process.setSourceMapsEnabled(true)`.
- fcb7dfb: If loading the config or running checks throws, `mrl` now prints `monorepolint (mrl) had an unexpected error:` followed by the error and exits with code 101.
- 1c10d07: `mrl --version` now prints the installed version of `@monorepolint/cli` instead of `unknown`.
- 5ca36fe: Refresh runtime dependency ranges to their latest minor and patch releases (`tslib` 2.9.1, `chalk` 6.0.1, `yargs` 18.2.0, `semver` 7.8.6, `zod` 4.6.7, `jest-diff` 30.5.2, `glob` 14.0.6). No API changes.
- a5fabd8: Published tarballs now contain only build output (`build/js`, `build/types`, plus `bin` for the CLI), `CHANGELOG.md`, `LICENSE` and `package.json`. Sources, tests, `tsconfig.json`, `vitest.config.mjs`, `.turbo` logs, coverage reports and `tsconfig.tsbuildinfo` are no longer shipped.
- 0ee3b7d: Runtime dependency changes since 0.5.0 (major upgrades in bold):

  - `@monorepolint/cli`: **`yargs` 17 → 18**, **`chalk` 5 → 6**
  - `@monorepolint/core`: **`chalk` 5 → 6**
  - `@monorepolint/config`: removed `chalk` (unused)
  - `@monorepolint/rules`: **`runtypes` replaced by `zod` 4** (see the option-validation note), **`jest-diff` 29 → 30** (changes the diff text in `--verbose` messages), **`globby` 14 → 16**, `semver` 7.6 → 7.8
  - `@monorepolint/utils`: **`glob` 10 → 14** (matching now uses minimatch 11, with ReDoS-safe patterns), **`find-up` 7 → 8**, **`read-yaml-file` 2 → 3**, `micromatch` 4.0.5 → 4.0.8
  - `@monorepolint/archetypes` (new in 0.6.0): its only third-party dependencies are now `find-packages`, `find-up` 8 and `tslib`; removed the unused `glob`, `micromatch` and `read-yaml-file` that earlier alphas declared

  All packages also moved to `tslib` 2.8. Several of these dependencies require newer Node; see the engines note. Development-only dependency upgrades and the workspace's `pnpm.overrides` do not affect consumers.
- Updated dependencies [5ca36fe]
- Updated dependencies [4f5562f]
- Updated dependencies [1ef0354]
- Updated dependencies [a5fabd8]
- Updated dependencies [0ee3b7d]
- Updated dependencies [2505114]
  - @monorepolint/config@0.6.0-alpha.7
  - @monorepolint/core@0.6.0-alpha.7
  - @monorepolint/utils@0.6.0-alpha.7

## 0.6.0-alpha.6

### Minor Changes

- c1914bd: Dropping support for anything less than node 20

### Patch Changes

- Updated dependencies [c1914bd]
  - @monorepolint/config@0.6.0-alpha.6
  - @monorepolint/core@0.6.0-alpha.6
  - @monorepolint/utils@0.6.0-alpha.6

## 0.6.0-alpha.5

### Patch Changes

- 9f6fea7: Upgraded versions to minor bumps
- Updated dependencies [9f6fea7]
  - @monorepolint/config@0.6.0-alpha.5
  - @monorepolint/utils@0.6.0-alpha.5
  - @monorepolint/core@0.6.0-alpha.5

## 0.6.0-alpha.4

### Patch Changes

- @monorepolint/config@0.6.0-alpha.4
- @monorepolint/core@0.6.0-alpha.4
- @monorepolint/utils@0.6.0-alpha.4

## 0.6.0-alpha.3

### Patch Changes

- 505f6c2: mrl now suggests a better command when using pnpm
  - @monorepolint/config@0.6.0-alpha.3
  - @monorepolint/core@0.6.0-alpha.3
  - @monorepolint/utils@0.6.0-alpha.3

## 0.6.0-alpha.2

### Patch Changes

- 4f42aad: Upgraded dependencies

  - `@docusaurus/*`: 3.7.0
  - `@mdx-js/react`: 3.1.0
  - `chalk`: 5.4.1
  - `eslint`: 9.18.0
  - `gh-pages`: 6.3.0
  - `gh-pages`: 6.3.0
  - `globals`: 15.14.0
  - `globby`: 14.0.2
  - `husky`: 15.14.0
  - `lint-staged`: 15.3.0
  - `micromatch`: 4.0.8
  - `mock-fs`: 5.4.1
  - `prettier`: 3.4.2
  - `prism-react-renderer`:2.4.1
  - `semver`: 7.6.3
  - `tslib`: 2.8.1
  - `tsup`: 8.3.5
  - `typescript-eslint`: 8.20.0
  - `turbo`: 2.x

- Updated dependencies [4f42aad]
  - @monorepolint/config@0.6.0-alpha.2
  - @monorepolint/utils@0.6.0-alpha.2
  - @monorepolint/core@0.6.0-alpha.2

## 0.6.0-alpha.1

### Patch Changes

- Updated dependencies [c57d210]
  - @monorepolint/config@0.6.0-alpha.1
  - @monorepolint/core@0.6.0-alpha.1
  - @monorepolint/utils@0.6.0-alpha.1

## 0.6.0-alpha.0

### Minor Changes

- 8c4294d: config files can now be a factory function

### Patch Changes

- Updated dependencies [8c4294d]
  - @monorepolint/config@0.6.0-alpha.0
  - @monorepolint/core@0.6.0-alpha.0
  - @monorepolint/utils@0.6.0-alpha.0

## 0.5.0

### Minor Changes

- 45fb496: I failed to take good notes over the last few years. Sorry.

### Patch Changes

- b024660: Internal change to how publish happens
- b024660: Internal
- Updated dependencies [b024660]
- Updated dependencies [3351fa9]
- Updated dependencies [b024660]
- Updated dependencies [45fb496]
  - @monorepolint/config@0.5.0
  - @monorepolint/core@0.5.0
  - @monorepolint/utils@0.5.0

## 0.5.0-beta.10

### Patch Changes

- Updated dependencies [3351fa9]
  - @monorepolint/config@0.5.0-beta.10
  - @monorepolint/core@0.5.0-beta.10
  - @monorepolint/utils@0.5.0-beta.10

## 0.5.0-beta.9

### Patch Changes

- Internal
- Updated dependencies
  - @monorepolint/config@0.5.0-beta.9
  - @monorepolint/core@0.5.0-beta.9
  - @monorepolint/utils@0.5.0-beta.9

## 0.5.0-beta.8

### Patch Changes

- b024660: Internal change to how publish happens
- Updated dependencies [b024660]
  - @monorepolint/config@0.5.0-beta.8
  - @monorepolint/core@0.5.0-beta.8
  - @monorepolint/utils@0.5.0-beta.8

## 0.5.0-beta.0

### Minor Changes

- 45fb496: I failed to take good notes over the last few years. Sorry.

### Patch Changes

- Updated dependencies [45fb496]
  - @monorepolint/config@0.5.0-beta.0
  - @monorepolint/core@0.5.0-beta.0
  - @monorepolint/utils@0.5.0-beta.0
