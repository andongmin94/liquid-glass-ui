import { spawnSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";

const candidates = [
  process.env.WORKERS_CI_COMMIT_SHA,
  process.env.GITHUB_SHA,
  spawnSync("git", ["rev-parse", "HEAD"], {
    cwd: new URL("../..", import.meta.url),
    encoding: "utf8",
  }).stdout?.trim(),
];
const commit =
  candidates.find((value) => /^[\da-f]{40}$/i.test(value ?? ""))?.toLowerCase() ?? "local";
const output = new URL("../public/build-info.json", import.meta.url);
mkdirSync(new URL(".", output), { recursive: true });
writeFileSync(output, JSON.stringify({ commit }, null, 2) + "\n");
