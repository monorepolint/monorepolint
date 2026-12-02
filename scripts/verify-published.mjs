// Checks that the current version of every public workspace package was fully
// released: the version is on npm, its `<name>@<version>` git tag is on
// origin, and that tag has a GitHub release.
//
// changesets/action only creates tags and GitHub releases for the packages that
// `pnpm publish -r` reports publishing in that run. When a publish fails partway
// and the workflow is re-run, the already-published packages are skipped, so
// their tags and releases are never created, yet the run goes green. Running
// this after the publish step turns that into a failure that lists what is
// missing.
//
// Needs `npm`, `git` (with an `origin` remote) and `gh` (with GH_TOKEN set) on
// PATH. Exits non-zero if anything is missing.

import { getPackages } from "@manypkg/get-packages";
import { spawnSync } from "node:child_process";
import console from "node:console";
import path from "node:path";
import process from "node:process";
import { setTimeout as sleep } from "node:timers/promises";
import { pathToFileURL } from "node:url";

/**
 * @typedef {object} Checks
 * @property {(name: string, version: string) => boolean | Promise<boolean>} npm
 *   whether `name@version` is on the npm registry
 * @property {(tag: string) => boolean | Promise<boolean>} tag
 *   whether the git tag exists on origin
 * @property {(tag: string) => boolean | Promise<boolean>} release
 *   whether a GitHub release exists for the tag
 */

/**
 * Lists what is missing for each public package.
 * @param {{ name: string; version: string; private?: boolean }[]} packageJsons
 * @param {Checks} checks
 * @returns {Promise<string[]>} one line per missing item; empty when all is released
 */
export async function findMissing(packageJsons, checks) {
  const missing = [];
  for (const pkg of packageJsons) {
    if (pkg.private) continue;
    const tag = `${pkg.name}@${pkg.version}`;
    if (!(await checks.npm(pkg.name, pkg.version))) missing.push(`${tag}: not on npm`);
    if (!(await checks.tag(tag))) missing.push(`${tag}: no git tag on origin`);
    if (!(await checks.release(tag))) missing.push(`${tag}: no GitHub release`);
  }
  return missing;
}

function spawn(cmd, args) {
  const result = spawnSync(cmd, args, { encoding: "utf8" });
  if (result.error) throw result.error;
  return result;
}

function fail(what, result) {
  return new Error(
    `${what} failed (exit ${result.status}):\n${result.stderr || result.stdout}`.trimEnd(),
  );
}

/** @type {Checks} */
export const liveChecks = {
  npm(name, version) {
    const result = spawn("npm", ["view", `${name}@${version}`, "version", "--json"]);
    // An existing package without this version prints nothing and exits 0.
    if (result.status === 0) return result.stdout.trim() !== "";
    if (/\bE404\b/.test(result.stderr)) return false;
    throw fail(`npm view ${name}@${version}`, result);
  },
  tag(tag) {
    const result = spawn("git", [
      "ls-remote",
      "--exit-code",
      "--tags",
      "origin",
      `refs/tags/${tag}`,
    ]);
    if (result.status === 0) return true;
    if (result.status === 2) return false; // --exit-code: no matching ref
    throw fail(`git ls-remote ${tag}`, result);
  },
  release(tag) {
    const result = spawn("gh", ["release", "view", tag, "--json", "tagName"]);
    if (result.status === 0) return true;
    if (/release not found/i.test(result.stderr)) return false;
    throw fail(`gh release view ${tag}`, result);
  },
};

async function main() {
  const { packages } = await getPackages(process.cwd());
  const packageJsons = packages.map((pkg) => pkg.packageJson);

  // A version published moments ago can take minutes to show up in the
  // registry: on the first trusted publish (0.6.0-alpha.7) the last two
  // packages took over 2 minutes. Keep retrying for up to 5 minutes.
  const deadline = Date.now() + 5 * 60_000;
  const delayMs = 15_000;
  let missing = await findMissing(packageJsons, liveChecks);
  while (missing.length > 0 && Date.now() + delayMs < deadline) {
    console.error(`verify-published: ${missing.length} missing, retrying in ${delayMs / 1000}s`);
    await sleep(delayMs);
    missing = await findMissing(packageJsons, liveChecks);
  }

  if (missing.length > 0) {
    console.error(`verify-published: release incomplete:\n  ${missing.join("\n  ")}`);
    process.exit(1);
  }
  const count = packageJsons.filter((pkg) => !pkg.private).length;
  console.error(`verify-published: all ${count} public packages are on npm, tagged and released`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  main().catch((e) => {
    console.error(`verify-published: ${e instanceof Error ? e.message : e}`);
    process.exit(1);
  });
}
