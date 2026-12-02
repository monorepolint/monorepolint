# @monorepolint/archetypes

## 0.6.0-alpha.7

### Minor Changes

- 4f5562f: All packages now require Node `>=22.13` (0.5.0 declared `>=18`). Node 18 and 20 are end-of-life, and several runtime dependencies already required newer Node: `find-up@8` and `globby@16` (Node 20), `yargs@18` (`>=22.12` on the Node 22 line), `chalk@6` (Node 22) and `read-yaml-file@3` (`>=22.13`). Upgrade Node before upgrading monorepolint.

### Patch Changes

- 5db6942: An archetypes rules provider can now return rules with typed options, such as `[Rules.packageEntry({ ... })]`. With `strictFunctionTypes` these failed to compile because the provider had to return `RuleModule<unknown>[]`. The provider and `buildRules()` now use `RuleModule<any>[]`, the same type as `Config["rules"]`.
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
- Updated dependencies [fcb7dfb]
- Updated dependencies [5ca36fe]
- Updated dependencies [4f5562f]
- Updated dependencies [a5fabd8]
- Updated dependencies [0ee3b7d]
- Updated dependencies [fcb7dfb]
- Updated dependencies [fcb7dfb]
  - @monorepolint/rules@0.6.0-alpha.7
  - @monorepolint/config@0.6.0-alpha.7

## 0.6.0-alpha.6

### Minor Changes

- c1914bd: Dropping support for anything less than node 20

### Patch Changes

- Updated dependencies [c1914bd]
- Updated dependencies [5cf4a93]
- Updated dependencies [b8d9bfb]
  - @monorepolint/config@0.6.0-alpha.6
  - @monorepolint/rules@0.6.0-alpha.6

## 0.6.0-alpha.5

### Patch Changes

- 9f6fea7: Upgraded versions to minor bumps
- Updated dependencies [9f6fea7]
  - @monorepolint/config@0.6.0-alpha.5
  - @monorepolint/rules@0.6.0-alpha.5

## 0.6.0-alpha.4

### Minor Changes

- 7b6fd9d: Introduce @monorepolint/archetypes

### Patch Changes

- Updated dependencies [50b64ed]
- Updated dependencies [3883483]
  - @monorepolint/rules@0.6.0-alpha.4
  - @monorepolint/config@0.6.0-alpha.4
