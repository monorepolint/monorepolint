# @monorepolint/rules

## 0.6.0-alpha.7

### Minor Changes

- 4f5562f: All packages now require Node `>=22.13` (0.5.0 declared `>=18`). Node 18 and 20 are end-of-life, and several runtime dependencies already required newer Node: `find-up@8` and `globby@16` (Node 20), `yargs@18` (`>=22.12` on the Node 22 line), `chalk@6` (Node 22) and `read-yaml-file@3` (`>=22.13`). Upgrade Node before upgrading monorepolint.
- fcb7dfb: Rule options are now validated with zod instead of runtypes (`runtypes` is no longer a dependency; `zod` is). Invalid options produce zod error messages, and the exported `Options` types are inferred from the zod schemas. Some option shapes that 0.5.0 accepted are now rejected or behave differently:

  - `fileContents`: a `generator` that returns `undefined` no longer deletes the file. It reports "Generator function failed". Return `REMOVE` instead (or use `template: REMOVE`). A generator that throws now reports an unfixable error for that package instead of aborting the run.
  - `consistentDependencies`: `options: {}` is rejected. Omit `options` or pass `ignoredDependencies: []`.
  - `standardTsconfig`: `template` must be an object; a string template is no longer accepted.

### Patch Changes

- fcb7dfb: `consistentVersions`: in the array form of `matchDependencyVersions`, a dependency whose version has no semver version in it (for example `workspace:^` or `link:../foo`) is now reported unless it exactly matches a listed protocol value; previously it was skipped. Only listed values that end in `:` (such as `catalog:` or `workspace:`) are treated as protocols.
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
- fcb7dfb: `requireDependency` no longer accepts `undefined` as a dependency version; use `REMOVE` to delete an entry. `undefined` removed the entry only in 0.6.0-alpha.3 through alpha.5. In alpha.6 it was accepted but silently ignored, and it now fails options validation. 0.5.0 never accepted it.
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
- b8d9bfb: Major Enhancement: Introducing the REMOVE symbol for declarative cleanup

  This release introduces a powerful new `REMOVE` symbol that enables declarative removal of unwanted configurations, files, and dependencies across your monorepo. The REMOVE symbol provides a unified, intuitive API for cleanup operations across multiple rules.

  **What's New:**

  - **Universal REMOVE Symbol**: Import `{ REMOVE }` from `@monorepolint/rules` to use across all supported rules
  - **Four Rules Enhanced**: Added REMOVE support to fileContents, packageScript, requireDependency, and packageEntry rules
  - **Declarative Cleanup**: Specify what should NOT exist rather than just what should exist
  - **Consistent API**: Same REMOVE symbol works across all supported rules with intuitive syntax
  - **Safe Operations**: Handles non-existent items gracefully (no errors when removing something that doesn't exist)

  **Import and Usage Examples:**

  ```javascript
  import {
    fileContents,
    packageEntry,
    packageScript,
    REMOVE,
    requireDependency,
  } from "@monorepolint/rules";

  export default {
    rules: [
      // fileContents: Remove unwanted files entirely
      fileContents({
        file: "unwanted-config.json",
        template: REMOVE, // Delete file if it exists
      }),

      // packageScript: Remove scripts with direct or enhanced syntax
      packageScript({
        scripts: {
          "outdated-script": REMOVE, // Direct removal syntax
          build: "tsc", // Normal script management
          "conditional-task": {
            options: [
              "old-command",
              REMOVE,
            ], // Accept removal as valid option
            fixValue: REMOVE, // Remove when fixing
          },
        },
      }),

      // requireDependency: Remove dependencies across all types
      requireDependency({
        dependencies: {
          lodash: REMOVE, // Remove from dependencies
          react: "^18.0.0", // Keep with specific version
        },
        devDependencies: {
          "old-test-lib": REMOVE, // Remove from devDependencies
          vitest: "^1.0.0", // Keep this devDependency
        },
        peerDependencies: {
          "deprecated-peer": REMOVE, // Remove from peerDependencies
        },
      }),

      // packageEntry: Remove top-level package.json fields
      packageEntry({
        entries: {
          scripts: REMOVE, // Remove entire scripts field
          description: "My package", // Keep with specific value
          browser: REMOVE, // Remove browser field
          main: "./index.js", // Keep this field
        },
      }),
    ],
  };
  ```

  **Rule-Specific Features:**

  - **fileContents**: Simple `template: REMOVE` syntax for file deletion
  - **packageScript**: Direct syntax (`"script": REMOVE`) plus enhanced options syntax with `fixValue: REMOVE`
  - **requireDependency**: Works across dependencies, devDependencies, peerDependencies, and optionalDependencies
  - **packageEntry**: Remove any top-level package.json field while managing others normally

  **Benefits:**

  - **Maintainability**: Easier to specify and maintain cleanup rules across your monorepo
  - **Consistency**: Same REMOVE pattern works across different types of configurations
  - **Flexibility**: Mix removal with regular configuration management in the same rule
  - **Safety**: Won't error on items that are already removed/missing
  - **Integration**: Works seamlessly with `--fix` flag for automated cleanup operations

### Patch Changes

- 5cf4a93: Support protocols in consistentVersion rule, e.g. `catalog:`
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

- 50b64ed: Introduces a new rule: forceError
- 3883483: Introduces new rule: oncePerPackage
  - @monorepolint/config@0.6.0-alpha.4
  - @monorepolint/core@0.6.0-alpha.4
  - @monorepolint/utils@0.6.0-alpha.4

## 0.6.0-alpha.3

### Patch Changes

- 6a63a44: Feature: requireDependency now allows undefined for versions to remove the entry
  - @monorepolint/config@0.6.0-alpha.3
  - @monorepolint/core@0.6.0-alpha.3
  - @monorepolint/utils@0.6.0-alpha.3

## 0.6.0-alpha.2

### Patch Changes

- 4f42aad: Updated docs with example of removing a file with fileContents rule
- 4f42aad: Improved message and longMessage for the fileContents rule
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

### Patch Changes

- Updated dependencies [8c4294d]
  - @monorepolint/config@0.6.0-alpha.0
  - @monorepolint/core@0.6.0-alpha.0
  - @monorepolint/utils@0.6.0-alpha.0

## 0.5.0

### Minor Changes

- 3351fa9: @monorepolint/rules exposes createRuleFactory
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

### Minor Changes

- 3351fa9: @monorepolint/rules exposes createRuleFactory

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
