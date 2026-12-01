import { coverageConfigDefaults, defaultExclude, defineProject } from "vitest/config";

export default defineProject({
  test: {
    exclude: [...defaultExclude, "**/build/**"],
    pool: "forks",
    coverage: {
      provider: "v8",
      enabled: true,
      exclude: [...coverageConfigDefaults.exclude, "vitest.config.*"],
    },
  },
});
