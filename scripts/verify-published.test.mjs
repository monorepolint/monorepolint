import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { findMissing } from "./verify-published.mjs";

const pkgs = [
  { name: "monorepolint", version: "1.0.0" },
  { name: "@monorepolint/cli", version: "1.0.0" },
  { name: "@monorepolint/docs", version: "1.0.0", private: true },
];

const all = { npm: () => true, tag: () => true, release: () => true };

describe("findMissing", () => {
  it("returns nothing when every public package is published, tagged and released", async () => {
    assert.deepEqual(await findMissing(pkgs, all), []);
  });

  it("skips private packages", async () => {
    const seen = [];
    const record = (x) => (seen.push(x), true);
    await findMissing(pkgs, { npm: record, tag: record, release: record });
    assert.ok(!seen.some((x) => String(x).includes("docs")));
  });

  it("lists a version missing from npm", async () => {
    const missing = await findMissing(pkgs, {
      ...all,
      npm: (name) => name !== "@monorepolint/cli",
    });
    assert.deepEqual(missing, ["@monorepolint/cli@1.0.0: not on npm"]);
  });

  it("lists missing tags and releases after a partial re-run", async () => {
    const missing = await findMissing(pkgs, {
      npm: () => true,
      tag: (tag) => tag !== "monorepolint@1.0.0",
      release: async (tag) => tag === "monorepolint@1.0.0",
    });
    assert.deepEqual(missing, [
      "monorepolint@1.0.0: no git tag on origin",
      "@monorepolint/cli@1.0.0: no GitHub release",
    ]);
  });

  it("propagates errors from a check instead of reporting the item as missing", async () => {
    await assert.rejects(
      findMissing(pkgs, {
        ...all,
        npm: () => {
          throw new Error("registry unreachable");
        },
      }),
      /registry unreachable/,
    );
  });
});
