## How to contribute to monorepolint

#### **Did you find a bug?**

- **Ensure the bug was not already reported** by searching on GitHub under [Issues](https://github.com/monorepolint/monorepolint/issues).

- If you're unable to find an open issue addressing the problem, [open a new one](https://github.com/monorepolint/monorepolint/issues/new). Be sure to include a **title and clear description**, as much relevant information as possible, and a **code sample** or an **executable test case** demonstrating the expected behavior that is not occurring.

- If possible, use the relevant bug report templates to create the issue. Simply copy the content of the appropriate template, make the necessary changes to demonstrate the issue, and **paste the content into the issue description**:

#### **Did you write a patch that fixes a bug?**

- Open a new GitHub pull request with the patch.

- Ensure the PR description clearly describes the problem and solution. Include the relevant issue number if applicable.

#### **Running monorepolint on this repo**

This repo lints itself with the config in `packages/internal-mrl-config`, and `mrl` loads that package's build output, not its source. After changing `packages/internal-mrl-config/src/monorepolint.config.ts`, rebuild it before running `mrl check --fix`:

```bash
pnpm turbo run transpile-typescript --filter=@monorepolint/internal-mrl-config
pnpm exec mrl check --fix
```

A stale build applies the old rules and can silently undo recent changes (for example, reverting `engines` to an older Node floor).

#### **Did you fix whitespace, format code, or make a purely cosmetic patch?**

Changes that are cosmetic in nature and do not add anything substantial to the stability, functionality, or testability of this project will generally not be accepted.

Thanks! :heart: :heart: :heart:

monorepolint Team
