import assert from "node:assert/strict";
import { setTimeout as delay } from "node:timers/promises";

const expected = process.env.EXPECTED_COMMIT?.toLowerCase();
assert.match(expected ?? "", /^[\da-f]{40}$/, "EXPECTED_COMMIT must be a full Git SHA");
const marker = new URL("/build-info.json", process.env.DOCS_TEST_URL ?? "https://liquid-glass-ui.andongmin.com");
const deadline = Date.now() + 5 * 60_000;
const timeout = AbortSignal.timeout(5 * 60_000);

// Cloudflare builds independently of Actions. Run the browser checks against this push.
while (true) {
  try {
    const response = await fetch(marker, {
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.any([timeout, AbortSignal.timeout(15_000)]),
    });
    assert.equal(response.status, 200, `Deployment marker returned HTTP ${response.status}`);
    assert.match(response.headers.get("content-type") ?? "", /^application\/json(?:\s*;|$)/i);
    const { commit } = await response.json();
    if (commit !== expected) throw new Error(`Deployment reports ${commit ?? "no commit"}`);
    console.log(`${marker.origin} is serving ${expected}`);
    break;
  } catch (error) {
    const remaining = deadline - Date.now();
    if (remaining <= 0) throw new Error(`Timed out waiting for ${expected}`, { cause: error });
    console.log(`Waiting for deployment: ${error.message}`);
    await delay(Math.min(5_000, remaining));
  }
}
