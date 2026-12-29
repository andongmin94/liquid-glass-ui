import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { after, before, test } from "node:test";
import { fileURLToPath } from "node:url";
import { preview } from "vite";
import { chromium, firefox, webkit } from "@playwright/test";
import catalog from "@liquid-glass/registry/catalog" with { type: "json" };

const sections = ["components", "charts", "templates"];
let server, origin;
before(async () => {
  if (process.env.DOCS_TEST_URL) {
    origin = process.env.DOCS_TEST_URL;
  } else {
    server = await preview({
      root: fileURLToPath(new URL("../", import.meta.url)),
      configFile: false,
      appType: "mpa",
      logLevel: "error",
      build: { outDir: "dist/public" },
      plugins: [
        {
          name: "cloudflare-directory-index",
          configurePreviewServer({ middlewares }) {
            middlewares.use((request, _response, next) => {
              // Cloudflare serves /section/slug/index.html at /section/slug.
              const path = request.url.split("?")[0];
              if (!path.includes(".") && !path.endsWith("/"))
                request.url = request.url.replace(path, path + "/index.html");
              next();
            });
          },
        },
      ],
      preview: { host: "127.0.0.1", port: 0 },
    });
    origin = `http://127.0.0.1:${server.httpServer.address().port}/`;
  }
});
after(async () => {
  await server?.close();
});

if (process.env.DOCS_REVIEW_WIDTH) {
  test("catalog layout and demo loading", async (t) => {
    assert.ok(server, "Run catalog reviews against the local preview");
    const engine = { chromium, firefox, webkit }[process.env.PLAYWRIGHT_BROWSER ?? "chromium"];
    const browser = await engine.launch({ channel: process.env.PLAYWRIGHT_CHANNEL });
    t.after(() => browser.close());
    const width = Number(process.env.DOCS_REVIEW_WIDTH);
    const page = await browser.newPage({
      viewport: { width, height: Number(process.env.DOCS_REVIEW_HEIGHT) },
      isMobile: width === 390,
      hasTouch: width < 600,
      colorScheme: process.env.DOCS_REVIEW_MODE,
      reducedMotion: width === 320 ? "reduce" : "no-preference",
    });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    for (const section of sections) {
      for (const { slug } of catalog[section]) {
        const path = `/${section}/${slug}`;
        const response = await page.goto(new URL(path, origin).href);
        assert.equal(response.status(), 200, path);
        if (section === "templates") {
          const frame = page.frameLocator("iframe");
          await frame.locator("[data-lq-portal].fullscreen-preview").waitFor({ state: "attached" });
          await frame.locator(".fullscreen-preview h1").first().waitFor();
        } else {
          await page
            .locator(".demo-scope > :not(.demo-message)")
            .first()
            .waitFor({ state: "attached" });
        }
        await page.evaluate(() => document.fonts.ready);
        assert.ok(
          await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
          path,
        );
        assert.deepEqual(errors, [], path);
      }
    }
  });
}

async function get(path) {
  const response = await fetch(new URL(path, origin));
  assert.equal(response.status, 200, path);
  return response;
}

test("every catalog item has its own documentation and installable sources", async () => {
  const index = await (await get("/r/registry.json")).json();
  const expected = [
    "glass-theme",
    ...sections.flatMap((section) => catalog[section].map((entry) => entry.slug)),
  ];
  assert.deepEqual(index.items.map((item) => item.name).sort(), expected.sort());
  const items = new Set(expected);
  for (const name of items) {
    const item = await (await get(`/r/${name}.json`)).json();
    assert.equal(item.name, name);
    assert.ok(item.files.length && item.files.every((file) => file.content.trim()), name);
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

test("documents honor dark preferences before the app runs", async (t) => {
  const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL });
  t.after(() => browser.close());

  const systemPage = await browser.newPage({ colorScheme: "dark", javaScriptEnabled: false });
  for (const [path, title] of [
    ["/", "Liquid Glass UI"],
    ["/theme", "Theme workbench"],
  ]) {
    await systemPage.goto(new URL(path, origin).href);
    assert.ok(await systemPage.getByRole("heading", { name: title, exact: true }).isVisible());
    assert.equal(
      await systemPage
        .locator(".site-shell")
        .evaluate((node) => getComputedStyle(node).backgroundColor),
      "rgb(10, 18, 35)",
    );
  }
  await systemPage.goto(new URL("/components/popover", origin).href);
  assert.equal(
    await systemPage
      .locator(".site-shell")
      .evaluate((node) => getComputedStyle(node).backgroundColor),
    "rgb(10, 18, 35)",
  );
  await systemPage.goto(new URL("/preview/template-blog", origin).href);
  assert.equal(
    await systemPage.getByRole("heading", { name: "Notes on working with software" }).count(),
    1,
  );
  assert.equal(
    await systemPage
      .locator("#root .fullscreen-preview")
      .evaluate((node) => getComputedStyle(node).colorScheme),
    "dark",
  );
  await systemPage.close();

  const savedPage = await browser.newPage({ colorScheme: "light" });
  await savedPage.addInitScript(() => localStorage.setItem("liquid-glass-mode", "dark"));
  await savedPage.route("**/assets/*.js", (route) => route.abort());
  await savedPage.goto(new URL("/components/popover", origin).href);
  assert.equal(
    await savedPage
      .locator(".site-shell")
      .evaluate((node) => getComputedStyle(node).backgroundColor),
    "rgb(10, 18, 35)",
  );
  await savedPage.close();
});

test("the full-screen blog applies the query theme before hydration and preserves its content", async (t) => {
  const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL });
  t.after(() => browser.close());
  const page = await browser.newPage({
    colorScheme: "light",
    viewport: { width: 390, height: 844 },
  });
  await page.addInitScript(() => localStorage.setItem("liquid-glass-mode", "light"));
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  let ready;
  const held = new Promise((resolve) => {
    ready = resolve;
  });
  await page.route("**/assets/*.js", async (route) => {
    await held;
    await route.continue();
  });

  const heading = page.getByRole("heading", { name: "Notes on working with software" });
  try {
    await page.goto(new URL("/preview/template-blog?mode=dark", origin).href, {
      waitUntil: "commit",
    });
    await heading.waitFor();
    await page.waitForFunction(
      () =>
        getComputedStyle(document.querySelector("#root .fullscreen-preview")).colorScheme ===
        "dark",
    );
    // The template and its heading must already have their layout and typography
    // while the JavaScript request is still on hold.
    const initial = await heading.evaluate((node) => ({
      container: getComputedStyle(node.closest(".lq-workspace")).containerType,
      font: getComputedStyle(node).fontFamily,
    }));
    assert.equal(initial.container, "inline-size");
    assert.match(initial.font, /^"?Pretendard Variable"?(?:,|$)/);
    await heading.evaluate((node) => {
      window.initialHeading = node;
    });
  } finally {
    ready();
  }
  await page.locator("[data-lq-portal].fullscreen-preview").waitFor({ state: "attached" });
  assert.ok(await heading.evaluate((node) => node === window.initialHeading));
  assert.equal(
    await page
      .locator("#root .fullscreen-preview")
      .evaluate((node) => getComputedStyle(node).colorScheme),
    "dark",
  );
  const article = page.getByRole("button", { name: /^Read / }).first();
  await article.press("Enter");
  await page.getByRole("button", { name: "Back to articles" }).press("Enter");
  await heading.waitFor();
  assert.ok(await article.evaluate((node) => node === document.activeElement));
  assert.deepEqual(errors, []);
});

test("the first analytics filters persist while the template hydrates", async (t) => {
  const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL });
  t.after(() => browser.close());
  const page = await browser.newPage();
  const period = page.getByRole("combobox", { name: "Reporting period" });
  let resume;
  const scripts = new Promise((resolve) => {
    resume = resolve;
  });
  await page.route("**/assets/*.js", async (route) => {
    await scripts;
    await route.continue();
  });
  try {
    await page.goto(new URL("/preview/template-analytics", origin).href, { waitUntil: "commit" });
    await period.waitFor();
    assert.ok(await period.isDisabled());
    const details = page.locator("details").first();
    await details.locator("summary").click();
    await details.locator("table").waitFor();
    await details.locator("summary").click();
  } finally {
    resume();
  }
  await period.selectOption("7");
  await page.getByRole("combobox", { name: "Acquisition channel" }).selectOption("channel:Organic");
  await page.getByText("4,578", { exact: true }).first().waitFor();
  assert.equal(await period.inputValue(), "7");
});

test("mobile navigation, slug search and pagination work with a keyboard", async (t) => {
  const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL });
  t.after(() => browser.close());
  const page = await browser.newPage({
    viewport: { width: 360, height: 800 },
    isMobile: true,
    hasTouch: true,
  });
  await page.goto(new URL("/components/pagination", origin).href);
  const next = page.getByRole("link", { name: "Go to next page" });
  await next.press("Enter");
  await page.getByText("Page 2 of 3").waitFor();

  const toggle = page.getByRole("button", { name: "Toggle navigation" });
  const nav = page.getByRole("navigation", { name: "Main navigation" });
  await toggle.press("Enter");
  await page.keyboard.press("Tab");
  assert.ok(
    await nav.getByRole("link", { name: "Components" }).evaluate((el) => el.matches(":focus")),
  );
  await page.keyboard.press("Escape");
  await nav.waitFor({ state: "hidden" });
  assert.ok(await toggle.evaluate((el) => el.matches(":focus")));
  await toggle.tap();
  await nav.waitFor();
  await page.touchscreen.tap(10, 650);
  await nav.waitFor({ state: "hidden" });
  await toggle.press("Enter");
  await nav.getByRole("link", { name: "Theme" }).press("Tab");
  await nav.waitFor({ state: "hidden" });

  await page.keyboard.press("Control+k");
  const input = page.getByRole("combobox", { name: "Search the catalog" });
  for (const [query, path] of [
    ["template-cms", "/templates/template-cms"],
    ["DropdownMenu", "/components/dropdown-menu"],
  ]) {
    await input.fill(query);
    await page.getByRole("dialog").locator(`a[href="${path}"]`).first().waitFor();
    assert.equal(
      await page.getByRole("dialog").getByRole("option", { selected: true }).getAttribute("href"),
      path,
    );
  }
  await input.press("Escape");
  await page.goto(new URL("/components", origin).href);
  await page.getByRole("searchbox").fill("input-otp");
  await page.locator(".catalog-tile").nth(1).waitFor({ state: "detached" });
  await page.locator('.catalog-tile[href="/components/input-otp"]').waitFor();
  assert.equal(await page.locator(".catalog-tile").count(), 1);
  await page.setViewportSize({ width: 720, height: 860 });
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
});

test("deletion lists only records selected under the current filters", async (t) => {
  const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL });
  t.after(() => browser.close());
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(new URL("/preview/template-data-manager", origin).href);
  await page.locator("[data-lq-portal].fullscreen-preview").waitFor({ state: "attached" });
  const aurora = page.getByRole("checkbox", { name: "Select Aurora research panel" });
  const partner = page.getByRole("checkbox", { name: "Select Studio partner directory" });
  const remove = page.getByRole("button", { name: "Delete selected" });
  const filter = page.getByRole("combobox", { name: "Status", exact: true });
  const search = page.getByRole("searchbox");
  await aurora.check();
  await filter.selectOption("Pending");
  assert.ok(await remove.isDisabled());
  await filter.selectOption("all");
  assert.equal(await aurora.isChecked(), false);
  await aurora.check();
  await search.fill("Studio partner");
  await partner.check();
  await remove.click();
  const confirmation = page.getByRole("dialog", { name: "Delete 1 record?" });
  const names = confirmation.getByRole("list", { name: "Records to delete" });
  await names.waitFor();
  assert.deepEqual(await names.getByRole("listitem").allTextContents(), [
    "Studio partner directory (R-129)",
  ]);
  await confirmation.getByRole("button", { name: "Delete records" }).click();
  await page.getByText("Removed 1 record.").waitFor();
  await search.clear();
  await aurora.waitFor();
  assert.equal(await partner.count(), 0);
});

test("a failed source request can be retried without leaving Source", async (t) => {
  const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL });
  t.after(() => browser.close());
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true });
  let attempts = 0;
  await page.route("**/r/button.json", (route) => {
    attempts++;
    return attempts === 1 ? route.fulfill({ status: 503 }) : route.continue();
  });
  await page.goto(new URL("/components/button", origin).href);
  const source = page.getByRole("button", { name: "Source", exact: true });
  await source.tap();
  const retry = page.getByRole("button", { name: "Retry source" });
  await retry.tap();
  await page.getByRole("button", { name: "Copy source file" }).waitFor();
  assert.equal(attempts, 2);
  assert.equal(await source.getAttribute("aria-pressed"), "true");
  assert.match(await page.locator(".source-browser pre").innerText(), /Button/);
  assert.equal(await retry.count(), 0);
});

test("copy feedback follows the latest request and the current theme CSS", async (t) => {
  const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL });
  t.after(() => browser.close());
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(new URL("/theme", origin).href);
  await page.locator(".theme-result [data-lq-theme=light]").waitFor();
  const block = page.locator(".theme-result .copy-block");
  const button = block.getByRole("button");
  await page.evaluate(() =>
    Object.defineProperty(navigator, "clipboard", { value: undefined, configurable: true }),
  );
  await button.click();
  await block.getByText(/Clipboard unavailable/).waitFor();
  await page.evaluate(() => {
    let first = true;
    Object.defineProperty(navigator, "clipboard", {
      value: {
        async writeText(text) {
          if (first) {
            first = false;
            return new Promise((_, reject) => {
              window.rejectFirst = reject;
            });
          }
          window.clipboardText = text;
        },
      },
    });
  });
  await button.click();
  await button.click();
  await block.getByRole("button", { name: "Copied" }).waitFor();
  assert.equal(
    await page.evaluate(() => window.clipboardText),
    await block.locator("code").textContent(),
  );
  await page.evaluate(() => window.rejectFirst(new Error("Denied")));
  assert.equal(await button.getAttribute("aria-label"), "Copied");
  await page.getByRole("slider", { name: "Corner radius" }).press("ArrowRight");
  assert.equal(await button.getAttribute("aria-label"), "Copy theme CSS");
  await page.getByRole("button", { name: "Copy install command" }).click();
  assert.equal(
    await page.evaluate(() => window.clipboardText),
    `npx shadcn@latest add ${catalog.registryOrigin}/r/button.json`,
  );
  await page.getByRole("button", { name: "Copy theme example" }).click();
  const example = await page.evaluate(() => window.clipboardText);
  assert.match(example, /<GlassTheme mode="light" className="my-glass-theme">/);
  assert.match(example, /<Button variant="primary"/);
  assert.deepEqual(errors, []);
});

test("production smoke checks the registry, Popover theme, switch value and keyboard focus", async (t) => {
  for (const name of ["registry", "glass-theme", "popover"]) {
    const response = await get(`/r/${name}.json`);
    assert.match(response.headers.get("content-type") ?? "", /application\/json/i);
    const file = new URL(`../../registry/public/r/${name}.json`, import.meta.url);
    assert.deepEqual(await response.json(), JSON.parse(await readFile(file, "utf8")), name);
  }
  const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL });
  t.after(() => browser.close());
  const page = await browser.newPage({
    viewport: { width: 360, height: 800 },
    colorScheme: "dark",
    hasTouch: true,
    isMobile: true,
  });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(new URL("/components/popover", origin).href);
  const trigger = page.getByRole("button", { name: "Notifications" });
  await trigger.press("Enter");
  const popup = page.getByRole("dialog", { name: "Notification preferences" });
  await popup.waitFor();
  assert.equal(
    await popup.evaluate((el) => el.closest("[data-lq-portal]").dataset.lqTheme),
    "dark",
  );
  // The shell can load before Tailwind. Its reset must not flatten the two native buttons.
  for (const control of [trigger, popup.getByRole("button", { name: "Done" })]) {
    assert.deepEqual(
      await control.evaluate((el) => {
        const style = getComputedStyle(el);
        return [style.borderTopLeftRadius, style.paddingInlineStart, style.fontWeight];
      }),
      ["20px", "16px", "650"],
    );
  }
  const toggle = popup.getByRole("switch", { name: "Daily digest" });
  await toggle.tap();
  await page.keyboard.press("Escape");
  await popup.waitFor({ state: "hidden" });
  assert.ok(await trigger.evaluate((el) => el.matches(":focus")));
  await trigger.tap();
  await popup.waitFor();
  assert.ok(await toggle.isChecked());
  assert.deepEqual(errors, []);
});
