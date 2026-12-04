import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { fileURLToPath } from "node:url";
import { preview } from "vite";
import { chromium } from "playwright";
import catalog from "@liquid-glass/registry/catalog" with { type: "json" };

const sections = ["components", "charts", "templates"];
let server, origin;
before(async () => {
  if (process.env.DOCS_TEST_URL) {
    origin = process.env.DOCS_TEST_URL;
  } else {
    server = await preview({
      root: fileURLToPath(new URL("../", import.meta.url)),
      configFile: false, appType: "mpa", logLevel: "error",
      preview: { host: "127.0.0.1", port: 0 },
    });
    origin = `http://127.0.0.1:${server.httpServer.address().port}/`;
  }
});
after(async () => { await server?.close(); });

async function get(path) {
  const response = await fetch(new URL(path, origin));
  assert.equal(response.status, 200, path);
  return response;
}

test("every catalog item has its own documentation and installable sources", async () => {
  const index = await (await get("/r/registry.json")).json();
  const expected = ["glass-theme", ...sections.flatMap(section => catalog[section].map(entry => entry.slug))];
  assert.deepEqual(index.items.map(item => item.name).sort(), expected.sort());
  const items = new Set(expected);
  for (const name of items) {
    const item = await (await get(`/r/${name}.json`)).json();
    assert.equal(item.name, name);
    assert.ok(item.files.length && item.files.every(file => file.content.trim()), name);
    for (const dependency of item.registryDependencies) {
      const url = new URL(dependency);
      assert.equal(url.origin, index.homepage);
      const [, slug] = /^\/r\/([\w-]+)\.json$/.exec(url.pathname) ?? [];
      assert.ok(items.has(slug), dependency);
    }
  }
  for (const section of sections) {
    for (const { slug, title } of catalog[section]) {
      const html = await (await get(`/${section}/${slug}`)).text();
      assert.ok(html.includes(`<title>${title} · Liquid Glass UI</title>`), slug);
      assert.match(html, new RegExp(`<h1[^>]*>${title}</h1>`));
      assert.ok(html.includes(`/r/${slug}.json`), slug);
    }
  }
  for (const path of ["/components/does-not-exist", "/r/missing.json"]) {
    assert.equal((await fetch(new URL(path, origin))).status, 404, path);
  }
});

test("production Popover keeps its theme, switch value and keyboard focus", async t => {
  const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL });
  t.after(() => browser.close());
  const page = await browser.newPage({ viewport: { width: 360, height: 800 }, colorScheme: "dark", hasTouch: true, isMobile: true });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto(new URL("/components/popover", origin).href);
  const trigger = page.getByRole("button", { name: "Notifications" });
  await trigger.press("Enter");
  const popup = page.getByRole("dialog", { name: "Notification preferences" });
  await popup.waitFor();
  assert.equal(await popup.evaluate(el => el.closest("[data-lq-portal]").dataset.lqTheme), "dark");
  const toggle = popup.getByRole("switch", { name: "Daily digest" });
  await toggle.tap();
  await page.keyboard.press("Escape");
  await popup.waitFor({ state: "hidden" });
  assert.ok(await trigger.evaluate(el => el.matches(":focus")));
  await trigger.tap();
  await popup.waitFor();
  assert.ok(await toggle.isChecked());
  assert.deepEqual(errors, []);
});
