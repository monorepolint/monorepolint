---
"@monorepolint/archetypes": patch
---

An archetypes rules provider can now return rules with typed options, such as `[Rules.packageEntry({ ... })]`. With `strictFunctionTypes` these failed to compile because the provider had to return `RuleModule<unknown>[]`. The provider and `buildRules()` now use `RuleModule<any>[]`, the same type as `Config["rules"]`.
