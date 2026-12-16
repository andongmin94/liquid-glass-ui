import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { after, before, test } from "node:test";
import { fileURLToPath } from "node:url";
import { preview } from "vite";
import { chromium } from "@playwright/test";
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
      build: { outDir: "dist/public" },
      plugins: [{
        name: "cloudflare-directory-index",
        configurePreviewServer({ middlewares }) {
          middlewares.use((request, _response, next) => {
            // Cloudflare serves /section/slug/index.html at /section/slug.
            const path = request.url.split("?")[0];
            if (!path.includes(".") && !path.endsWith("/")) request.url = request.url.replace(path, path + "/index.html");
            next();
          });
        },
      }],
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
  for (const { slug } of catalog.templates) {
    const html = await (await get(`/preview/${slug}`)).text();
    assert.match(html, /class="fullscreen-preview"/, slug);
    assert.match(html, /<h1(?:\s|>)/, slug);
    assert.doesNotMatch(html, /Loading demo…|npx shadcn@latest add|<div hidden id="S:/, slug);
  }
  for (const path of ["/components/does-not-exist", "/r/missing.json"]) {
    assert.equal((await fetch(new URL(path, origin))).status, 404, path);
  }
});

test("documents honor dark preferences before the app runs", async t => {
  const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL });
  t.after(() => browser.close());

  const systemPage = await browser.newPage({ colorScheme: "dark", javaScriptEnabled: false });
  for (const [path, title] of [["/", "Liquid Glass UI"], ["/theme", "Theme workbench"]]) {
    await systemPage.goto(new URL(path, origin).href);
    assert.ok(await systemPage.getByRole("heading", { name: title, exact: true }).isVisible());
    assert.equal(await systemPage.locator(".site-shell").evaluate(node => getComputedStyle(node).backgroundColor), "rgb(18, 27, 24)");
  }
  await systemPage.goto(new URL("/components/popover", origin).href);
  assert.equal(await systemPage.locator(".site-shell").evaluate(node => getComputedStyle(node).backgroundColor), "rgb(18, 27, 24)");
  await systemPage.goto(new URL("/preview/template-blog", origin).href);
  assert.equal(await systemPage.getByRole("heading", { name: "Notes on working with software" }).count(), 1);
  assert.equal(await systemPage.locator("#root .fullscreen-preview").evaluate(node => getComputedStyle(node).colorScheme), "dark");
  await systemPage.close();

  const savedPage = await browser.newPage({ colorScheme: "light" });
  await savedPage.addInitScript(() => localStorage.setItem("liquid-glass-mode", "dark"));
  await savedPage.route("**/assets/*.js", route => route.abort());
  await savedPage.goto(new URL("/components/popover", origin).href);
  assert.equal(await savedPage.locator(".site-shell").evaluate(node => getComputedStyle(node).backgroundColor), "rgb(18, 27, 24)");
  await savedPage.close();
});

test("the full-screen blog applies the query theme before hydration and preserves its content", async t => {
  const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL });
  t.after(() => browser.close());
  const page = await browser.newPage({ colorScheme: "light", viewport: { width: 390, height: 844 } });
  await page.addInitScript(() => localStorage.setItem("liquid-glass-mode", "light"));
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("console", message => { if (message.type() === "error") errors.push(message.text()); });
  let ready;
  const held = new Promise(resolve => { ready = resolve; });
  await page.route("**/assets/*.js", async route => { await held; await route.continue(); });

  const heading = page.getByRole("heading", { name: "Notes on working with software" });
  try {
    await page.goto(new URL("/preview/template-blog?mode=dark", origin).href, { waitUntil: "commit" });
    await heading.waitFor();
    await page.waitForFunction(() => getComputedStyle(document.querySelector("#root .fullscreen-preview")).colorScheme === "dark");
    await heading.evaluate(node => { window.initialHeading = node; });
  } finally {
    ready();
  }
  await page.locator("[data-lq-portal].fullscreen-preview").waitFor({ state: "attached" });
  assert.ok(await heading.evaluate(node => node === window.initialHeading));
  assert.equal(await page.locator("#root .fullscreen-preview").evaluate(node => getComputedStyle(node).colorScheme), "dark");
  const article = page.getByRole("button", { name: /^Read / }).first();
  await article.press("Enter");
  await page.getByRole("button", { name: "Back to articles" }).press("Enter");
  await heading.waitFor();
  assert.ok(await article.evaluate(node => node === document.activeElement));
  assert.deepEqual(errors, []);
});

test("production smoke checks the registry, Popover theme, switch value and keyboard focus", async t => {
  for (const name of ["registry", "glass-theme", "popover"]) {
    const response = await get(`/r/${name}.json`);
    assert.match(response.headers.get("content-type") ?? "", /application\/json/i);
    const file = new URL(`../../registry/public/r/${name}.json`, import.meta.url);
    assert.deepEqual(await response.json(), JSON.parse(await readFile(file, "utf8")), name);
  }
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
