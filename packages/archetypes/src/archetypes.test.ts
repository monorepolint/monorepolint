import * as Rules from "@monorepolint/rules";
import { describe, expect, it } from "vitest";
import { archetypes } from "./archetypes.js";

describe(archetypes, () => {
  it("accepts a rules provider that returns rules with typed options", () => {
    // Under strictFunctionTypes this only compiles if the provider may return
    // rules whose options type is narrower than `unknown`.
    const result = archetypes(
      (shared, options: { node: string }) => [
        Rules.packageEntry({
          ...shared,
          options: { entries: { engines: { node: options.node } } },
        }),
      ],
      { unmatched: "skip" },
    )
      .addArchetype("app", ["app-a"], { node: ">=22" })
      .buildRules();

    expect(result.map((r) => r.name)).toContain("packageEntry");
  });
});
