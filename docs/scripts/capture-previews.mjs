import { mkdir, readFile, writeFile } from "node:fs/promises";
import { chromium } from "@playwright/test";

const catalog = JSON.parse(
  await readFile(new URL("../../registry/catalog.json", import.meta.url), "utf8"),
);
const output = new URL("../public/previews/", import.meta.url);
const origin = process.env.PREVIEW_ORIGIN ?? "http://127.0.0.1:4173";
const selected = new Set(process.argv.slice(2));
const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL });
await mkdir(output, { recursive: true });

// Show the surface that opens as well as the trigger that opens it.
const openSurfaces = {
  "alert-dialog": ["button:Remove draft", "alert-dialog-content"],
  dialog: ["dialog-trigger", "dialog-content"],
  "date-picker": ["button", "popover-content"],
  "dropdown-menu": ["dropdown-menu-trigger", "dropdown-menu-content"],
  popover: ["button:Notifications", "popover-content"],
  select: ["select-trigger", "select-content"],
  combobox: ["combobox-trigger", "combobox-content"],
  "hover-card": ["hover-card-trigger", "hover-card-content", "hover"],
  tooltip: ["tooltip-trigger", "tooltip-content", "hover"],
  "context-menu": ["context-menu-trigger", "context-menu-content", "context"],
  sheet: ["button:Open preferences", "sheet-content"],
  drawer: ["drawer-trigger", "drawer-content"],
  toast: ["button:Show toast", "toast"],
  sonner: ["button:Import three records", "[data-sonner-toast]"],
};

async function specimen(page, stage, slug) {
  const action = openSurfaces[slug];
  let target = stage.locator(".demo-scope > :not(.demo-message)").first();
  if (slug.startsWith("chart-")) target = stage.locator("figure").first();
  let anchor;
  if (action) {
    const [control, slot, kind] = action;
    anchor = control.startsWith("button")
      ? stage
          .getByRole(
            "button",
            control.includes(":") ? { name: control.split(":")[1], exact: true } : {},
          )
          .first()
      : stage.locator('[data-slot="' + control + '"]').first();
    if (kind === "hover") await anchor.hover();
    else await anchor.click({ button: kind === "context" ? "right" : "left" });
    const surface = slot.startsWith("[") ? slot : '[data-slot="' + slot + '"]';
    target = page.locator(surface + ":visible").last();
    await target.waitFor();
  }
  if (slug === "drawer" || slug === "sheet") {
    const header = target.locator("h2").first();
    const action = target.getByRole("button").last();
    if ((await header.isVisible()) && (await action.isVisible())) {
      anchor = header;
      target = action;
    }
  }
  const box = await target.boundingBox();
  if (!box) throw new Error("No visible specimen for " + slug);
  // Keep an adjacent trigger in frame when the floating surface and anchor fit.
  if (
    anchor &&
    [
      "popover",
      "combobox",
      "select",
      "dropdown-menu",
      "tooltip",
      "hover-card",
      "date-picker",
      "sheet",
      "drawer",
    ].includes(slug)
  ) {
    const a = await anchor.boundingBox();
    if (a) {
      const right = Math.max(box.x + box.width, a.x + a.width);
      const bottom = Math.max(box.y + box.height, a.y + a.height);
      box.x = Math.min(box.x, a.x);
      box.y = Math.min(box.y, a.y);
      box.width = right - box.x;
      box.height = bottom - box.y;
    }
  }
  const viewport = page.viewportSize();
  const width = Math.min(
    viewport.width,
    Math.max(255, box.width * 1.2, ((box.height + 44) * 5) / 3),
  );
  const height = Math.min(viewport.height, Math.max((width * 3) / 5, box.height + 34));
  const x = Math.max(0, Math.min(viewport.width - width, box.x + (box.width - width) / 2));
  const y = Math.max(0, Math.min(viewport.height - height, box.y + (box.height - height) / 2));
  return page.screenshot({ clip: { x, y, width, height } });
}

async function captureItem(page, category, slug) {
  const full = category === "templates";
  await page.setViewportSize(full ? { width: 1100, height: 660 } : { width: 940, height: 740 });
  await page.goto(origin + (full ? "/preview/" : "/" + category + "/") + slug);
  const stage = page.locator(full ? ".fullscreen-preview:not([data-lq-portal])" : ".item-stage");
  await stage.waitFor();
  await stage
    .locator(full ? ":scope > :not(.demo-message)" : ".demo-scope > :not(.demo-message)")
    .first()
    .waitFor();
  await stage.locator(".demo-message").waitFor({ state: "detached" });
  await page.addStyleTag({
    content: `
    .detail-layout { width: 100%; padding: 0; display: block; }
    .site-header, .site-footer, .detail-sidebar, .detail-breadcrumb, .detail-body > h1,
    .detail-description, .detail-section, .doc-siblings, .demo-tools { display: none; }
    .demo-card { border: 0; box-shadow: none; }
    .item-stage { border-radius: 0; }
    .item-stage .stage-content { min-height: 100dvh; padding: 28px; }
    .item-stage .demo-scope:not([data-lq-portal]) { width: min(100%, 550px); }
    .stage-photo { border-radius: 0; }
  `,
  });
  if (!full) await stage.scrollIntoViewIfNeeded();
  if (full) await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await stage.evaluate(async (element) => {
    await document.fonts.ready;
    await Promise.all(
      [...element.querySelectorAll("img")].map((img) => img.decode().catch(() => {})),
    );
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  });
  const capture = full ? await page.screenshot() : await specimen(page, stage, slug);
  const webp = await page.evaluate(async (png) => {
    const image = new Image();
    image.src = "data:image/png;base64," + png;
    await image.decode();
    const canvas = document.createElement("canvas");
    canvas.width = 600;
    canvas.height = 360;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle =
      getComputedStyle(document.querySelector(".site-shell") ?? document.body).getPropertyValue(
        "--site-bg",
      ) || "#f8f8f4";
    ctx.fillRect(0, 0, 600, 360);
    const scale = Math.min(600 / image.width, 360 / image.height);
    const width = image.width * scale,
      height = image.height * scale;
    ctx.drawImage(image, (600 - width) / 2, (360 - height) / 2, width, height);
    return canvas.toDataURL("image/webp", 0.88).split(",")[1];
  }, capture.toString("base64"));
  return Buffer.from(webp, "base64");
}

const captures = new Map();
try {
  const page = await browser.newPage({
    colorScheme: "light",
    reducedMotion: "reduce",
    deviceScaleFactor: 1.5,
  });
  page.setDefaultTimeout(9000);
  for (const category of ["components", "charts", "templates"]) {
    for (const { slug } of catalog[category]) {
      if (selected.size && !selected.has(slug)) continue;
      try {
        captures.set(slug, await captureItem(page, category, slug));
        console.log(slug);
      } catch (error) {
        console.error(slug, String(error));
        process.exitCode = 1;
      }
    }
  }
} finally {
  await browser.close();
}
// Vite reloads open documents when public files change. Finish the captures first.
for (const [slug, image] of captures) await writeFile(new URL(slug + ".webp", output), image);
