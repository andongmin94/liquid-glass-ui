import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";
import catalog from "@liquid-glass/registry/catalog" with { type: "json" };

const root = fileURLToPath(new URL("../dist/public/", import.meta.url));
const origin = catalog.registryOrigin;

function initialAssets(html, route) {
  // Inline data and commented examples must not become imaginary requests.
  const markup = html
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/(<script\b[^>]*>)[\s\S]*?<\/script\s*>/gi, "$1</script>");
  const assets = { javascript: new Set(), stylesheet: new Set() };
  for (const tag of markup.match(/<(?:script|link)\b[^>]*>/gi) ?? []) {
    const attributes = Object.fromEntries(
      [...tag.matchAll(/\b([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)].map(
        ([, name, double, single, bare]) => [name.toLowerCase(), double ?? single ?? bare],
      ),
    );
    const rel = attributes.rel?.toLowerCase().split(/\s+/) ?? [];
    let kind;
    let source;
    if (/^<script\b/i.test(tag) && attributes.src) {
      kind = "javascript";
      source = attributes.src;
    } else if (rel.includes("modulepreload")) {
      kind = "javascript";
      source = attributes.href;
    } else if (
      rel.includes("stylesheet") ||
      (rel.includes("preload") && attributes.as?.toLowerCase() === "style")
    ) {
      kind = "stylesheet";
      source = attributes.href;
    } else {
      continue;
    }
    assert.ok(source, `${route}: initial ${kind} has no URL`);
    const url = new URL(source.replaceAll("&amp;", "&"), origin + route);
    assert.equal(
      url.origin,
      origin,
      `${route}: external initial asset cannot be measured locally: ${source}`,
    );
    const pathname = decodeURIComponent(url.pathname);
    assert.match(
      pathname,
      kind === "javascript" ? /^\/assets\/.+\.m?js$/ : /^\/assets\/.+\.css$/,
      `${route}: unexpected initial ${kind} URL: ${source}`,
    );
    assert.ok(!pathname.split("/").includes(".."), `${route}: asset escapes build output`);
    assets[kind].add(pathname);
  }
  assert.ok(assets.javascript.size, `${route}: no initial JavaScript assets found`);
  assert.ok(assets.stylesheet.size, `${route}: no initial stylesheets found`);
  return assets;
}

const sizes = new Map();
function gzipBytes(path) {
  if (!sizes.has(path)) sizes.set(path, gzipSync(readFileSync(join(root, path))).length);
  return sizes.get(path);
}

// Keep Vite's 500 kB chunk limit and count each response once per page.
for (const name of readdirSync(join(root, "assets"), { recursive: true })) {
  if (!name.endsWith(".js")) continue;
  const bytes = statSync(join(root, "assets", name)).size;
  assert.ok(bytes <= 500_000, `${name}: ${bytes} bytes exceeds 500 kB`);
}

// The current docs load 269 KiB of initial JS and 53 KiB of CSS (gzip).
// Full-screen templates also load the selected screen's assets.
for (const route of ["/", "/components/popover", "/theme", "/preview/template-dashboard"]) {
  const limits = route.startsWith("/preview/")
    ? { javascript: 330, stylesheet: 70 }
    : { javascript: 300, stylesheet: 60 };
  const html = readFileSync(join(root, route, "index.html"), "utf8");
  for (const [kind, paths] of Object.entries(initialAssets(html, route))) {
    const size = [...paths].reduce((total, path) => total + gzipBytes(path), 0) / 1024;
    console.log(`${route} ${kind}: ${size.toFixed(1)} / ${limits[kind]} KiB gzip`);
    assert.ok(size <= limits[kind], `${route} exceeds its initial ${kind} budget`);
  }
}
