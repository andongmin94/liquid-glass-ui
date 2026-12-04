import { createServer, defineConfig, normalizePath, type Rolldown } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { readFileSync, readdirSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { StrictMode, createElement } from "react";
import { prerender } from "react-dom/static";
import ts from "typescript";
import { getGeneratedRegistryFiles, getRegistryDocument } from "@liquid-glass/registry/builder";

const docsRoot = fileURLToPath(new URL("./", import.meta.url));
const registryRoot = fileURLToPath(new URL("../registry/", import.meta.url));

// Vite discovers import.meta.glob demos only when someone visits them. Prepare
// their library entry points together so opening a new demo won't reload its peers.
function externalImports(src: string) {
  const packages = new Set<string>();
  for (const path of readdirSync(src, { recursive: true, encoding: "utf8" })) {
    if (!/\.tsx?$/.test(path)) continue;
    const source = readFileSync(join(src, path), "utf8");
    for (const { fileName } of ts.preProcessFile(source, true, true).importedFiles) {
      if (!fileName.startsWith(".") && !fileName.startsWith("@/") && !fileName.startsWith("@liquid-glass/registry/")) packages.add(fileName);
    }
  }
  return [...packages];
}

function escapeHtml(text: string) {
  return text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function screenAssets(bundle: Rolldown.OutputBundle, path: string) {
  const id = normalizePath(path);
  const entry = Object.values(bundle).find(chunk => chunk.type === "chunk" && chunk.facadeModuleId === id);
  if (!entry) throw new Error(`Missing document screen entry for ${path}`);

  const visited = new Set<string>();
  const styles = new Set<string>();
  function visit(file: string) {
    if (visited.has(file)) return;
    visited.add(file);
    const chunk = bundle[file];
    if (chunk?.type !== "chunk") return;
    chunk.imports.forEach(visit);
    chunk.viteMetadata?.importedCss.forEach(css => styles.add(css));
  }
  visit(entry.fileName);
  return { module: entry.fileName, styles: [...styles] };
}

async function prerenderDocs(outDir: string, mode: string, bundle: Rolldown.OutputBundle) {
  const template = await readFile(join(outDir, "index.html"), "utf8");
  const server = await createServer({
    root: docsRoot,
    configFile: false,
    mode,
    server: { middlewareMode: true, ws: false, watch: null },
    optimizeDeps: { noDiscovery: true },
    oxc: { jsx: { runtime: "automatic" } },
  });

  try {
    const { App, loadDocumentScreen } = await server.ssrLoadModule("/src/site.tsx");
    const { catalog, documentPaths, pageFor } = await server.ssrLoadModule("/src/catalog-data.ts");

    for (const path of documentPaths) {
      const page = pageFor(path);
      const { title, description, preview } = page;
      const canonical = new URL(path, catalog.registryOrigin).href;
      const screen = await loadDocumentScreen(page);
      const { prelude } = await prerender(createElement(StrictMode, null, createElement(App, { page, screen })));
      const markup = await new Response(prelude).text();
      const metadata = [
        `<meta name="description" content="${escapeHtml(description)}" />`,
        `<link rel="canonical" href="${escapeHtml(canonical)}" />`,
      ].join("\n    ");
      const modulePath = preview ? join(registryRoot, "src/components/liquid-glass", preview.path)
        : path === "/" ? join(docsRoot, "src/home.tsx")
          : path === "/theme" ? join(docsRoot, "src/workbench.tsx") : undefined;
      const assets = modulePath ? screenAssets(bundle, modulePath) : undefined;
      const links = assets ? [
        ...assets.styles.filter(file => !template.includes(`href="/${file}"`))
          .map(file => `<link rel="stylesheet" crossorigin href="/${file}" />`),
        `<link rel="modulepreload" crossorigin href="/${assets.module}" />`,
      ].join("\n    ") : "";
      const html = template
        .replace(/<title>[^<]*<\/title>/, () => `<title>${escapeHtml(title)}</title>`)
        .replace(/<meta name="description" content="[^"]*"\s*\/?>/, () => metadata)
        .replace("</head>", () => links ? `  ${links}\n  </head>` : "</head>")
        .replace('<div id="root"></div>', () => `<div id="root" data-document-path="${escapeHtml(path)}">${markup}</div>`);
      const file = join(outDir, path === "/" ? "index.html" : `${path.slice(1)}.html`);
      await mkdir(dirname(file), { recursive: true });
      await writeFile(file, html);
    }
    console.log(`Prerendered ${documentPaths.length} documentation pages.`);
  } finally {
    await server.close();
  }
}

export default defineConfig(({ command, mode }) => ({
  optimizeDeps: {
    include: command === "serve" ? [...new Set([
      ...externalImports(join(docsRoot, "src")),
      ...externalImports(join(registryRoot, "src")),
    ])] : [],
  },
  plugins: [
    react(),
    tailwindcss(),
    {
      name: "liquid-glass-prerender",
      apply: "build",
      async writeBundle({ dir }, bundle) {
        if (dir) await prerenderDocs(dir, mode, bundle);
      },
    },
    {
      name: "liquid-glass-registry",
      generateBundle() {
        for (const file of getGeneratedRegistryFiles()) {
          this.emitFile({ type: "asset", fileName: `r/${basename(file)}`, source: readFileSync(file) });
        }
      },
      configureServer(server) {
        server.middlewares.use((request, response, next) => {
          const match = request.url?.match(/^\/r\/([a-z0-9-]+)\.json(?:\?.*)?$/);
          if (!match) return next();
          try {
            const origin = `http://${request.headers.host ?? "127.0.0.1:4173"}`;
            const document = getRegistryDocument(match[1], origin);
            response.statusCode = document ? 200 : 404;
            response.setHeader("Content-Type", "application/json; charset=utf-8");
            response.end(JSON.stringify(document ?? { error: "Unknown registry item" }));
          } catch (error) {
            next(error);
          }
        });
      },
    },
  ],
}));
