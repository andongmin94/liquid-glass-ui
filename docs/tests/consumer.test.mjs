import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { fileURLToPath } from "node:url";
import { chromium, firefox, webkit } from "@playwright/test";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { createServer } from "vite";
import { verifyControls } from "./verify-controls.mjs";
import { verifyTemplates } from "./verify-templates.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
let server, browser, origin;
before(async () => {
  server = await createServer({
    root,
    configFile: false,
    plugins: [react(), tailwindcss()],
    server: { host: "127.0.0.1", port: 0 },
    logLevel: "error",
  });
  await server.listen();
  origin = `http://127.0.0.1:${server.httpServer.address().port}/`;
  const engine = { chromium, firefox, webkit }[process.env.PLAYWRIGHT_BROWSER ?? "chromium"];
  browser = await engine.launch({ channel: process.env.PLAYWRIGHT_CHANNEL });
});
after(async () => {
  await browser?.close();
  await server?.close();
});

const cases = {
  controls: verifyControls,
  templates: verifyTemplates,
  async theme(page) {
    const host = page.locator("[data-lq-portal].consumer-panel");
    const trigger = page.getByRole("button", { name: "Preferences" });
    await host.waitFor({ state: "attached" });
    const font = (el) => getComputedStyle(el).fontFamily;
    assert.equal(
      await page.getByRole("button", { name: "Host button" }).evaluate(font),
      "monospace",
    );
    const standalone = page.getByRole("button", { name: "Standalone button" });
    const metrics = (el) => {
      const style = getComputedStyle(el);
      return [
        style.borderTopLeftRadius,
        style.paddingInlineStart,
        style.fontSize,
        style.fontWeight,
      ];
    };
    assert.deepEqual(await trigger.evaluate(metrics), await standalone.evaluate(metrics));
    assert.match(await standalone.evaluate(font), /^"?Pretendard Variable"?(?:,|$)/);
    assert.equal(await host.evaluate((el) => el.getBoundingClientRect().height), 0);
    assert.ok(await page.locator("main .consumer-panel").evaluate((el) => el.offsetHeight >= 180));
    await trigger.press("Enter");
    const dialog = page.getByRole("dialog", { name: "Notification settings" });
    await dialog.waitFor();
    const accent = (el) => getComputedStyle(el).getPropertyValue("--lg-accent").trim();
    assert.equal(await dialog.evaluate(accent), "#ff0050");
    assert.equal(await dialog.evaluate(font), "serif");
    assert.equal(
      await dialog.getByRole("heading").evaluate((el) => getComputedStyle(el).fontWeight),
      "800",
    );
    await page.setViewportSize({ width: 520, height: 800 });
    await page.waitForFunction(
      () =>
        getComputedStyle(document.querySelector('[data-slot="popover-content"]'))
          .getPropertyValue("--lg-accent")
          .trim() === "#1457d3",
    );
    for (const [mode, color] of [
      ["dark", "#132440"],
      ["light", "#f9fbff"],
    ]) {
      await page.evaluate((value) => {
        document.documentElement.dataset.lqPreference = value;
      }, mode);
      await page.waitForFunction(
        (expected) =>
          getComputedStyle(document.querySelector('[data-slot="popover-content"]'))
            .getPropertyValue("--lg-surface")
            .trim() === expected,
        color,
      );
    }
    await page.keyboard.press("Escape");
    await dialog.waitFor({ state: "hidden" });
    assert.equal(await trigger.evaluate((el) => el.matches(":focus")), true);
    assert.equal(await host.evaluate((el) => el.getBoundingClientRect().height), 0);
  },
  async charts(page) {
    const release = page.getByRole("region", { name: "Release activity" });
    for (const view of ["count", "share"]) {
      await release.getByRole("combobox", { name: "View", exact: true }).selectOption(view);
      const dots = release.locator(".recharts-area-dot");
      await dots.nth(1).waitFor();
      const coords = await dots.evaluateAll((elements) =>
        elements.map((el) => [el.getAttribute("cx"), el.getAttribute("cy")]),
      );
      assert.equal(coords.length, 2);
      assert.notDeepEqual(coords[0], coords[1]);
      assert.ok(
        await dots.evaluateAll((elements) =>
          elements.every(
            (el) => el.r.baseVal.value >= 4 && getComputedStyle(el).strokeDasharray === "none",
          ),
        ),
      );
    }
    await release.getByRole("combobox", { name: "Period" }).selectOption({ label: "Sparse" });
    const points = release.locator(".recharts-area-dot");
    await points.nth(3).waitFor();
    assert.equal(await points.count(), 4);
    await release.locator("svg.recharts-surface[tabindex]").press("ArrowRight");
    const quiet = release.getByRole("status").filter({ hasText: "Quiet" });
    await quiet.waitFor();
    assert.deepEqual(await quiet.locator("b, dd").allTextContents(), ["—", "—", "0"]);

    const channels = page.getByRole("region", { name: "Acquisition mix" });
    const plot = channels.locator("svg.recharts-surface[tabindex]");
    await plot.focus();
    for (const [key, label] of [
      ["ArrowDown", "Direct"],
      ["ArrowRight", "Referral"],
      ["ArrowUp", "Direct"],
      ["ArrowLeft", "Organic search"],
    ]) {
      await plot.press(key);
      await channels.getByRole("status").getByText(label, { exact: true }).waitFor();
    }
    await page.setViewportSize({ width: 320, height: 780 });
    const mobile = page.getByRole("region", { name: "Mobile traffic" });
    const surface = mobile.locator("svg.recharts-surface[tabindex]");
    await surface.focus();
    const tip = mobile
      .getByRole("status")
      .filter({ hasText: "모바일앱신규사용자추천채널가입이벤트" });
    await tip.waitFor();
    // ResizeObserver can replace the ticks between two Playwright reads.
    // Measure the axis and tooltip in the same frame at the new viewport size.
    await page.waitForFunction(
      (region) => {
        const svg = region.querySelector("svg.recharts-surface[tabindex]");
        const tick = Array.from(svg?.querySelectorAll("text") ?? []).find((el) =>
          el.textContent.includes("모바일"),
        );
        const label = tick?.getBoundingClientRect();
        const box = region.querySelector('[role="status"]')?.getBoundingClientRect();
        return (
          label?.width > 0 &&
          label.left >= svg.getBoundingClientRect().left - 1 &&
          box?.width > 0 &&
          box.left >= 0 &&
          box.right <= innerWidth
        );
      },
      await mobile.elementHandle(),
    );
  },
};

for (const [name, verify] of Object.entries(cases)) {
  test(name, async (t) => {
    const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
    t.after(() => page.close());
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto(new URL("tests/consumer.html?case=" + name, origin).href);
    await verify(page);
    assert.deepEqual(errors, []);
  });
}
