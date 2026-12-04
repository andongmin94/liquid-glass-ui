import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";
import catalog from "@liquid-glass/registry/catalog" with { type: "json" };
import { getRegistryDocument } from "@liquid-glass/registry/builder";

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

function documentRoutes() {
  const sections = ["components", "charts", "templates"] as const;
  return [
    "/theme",
    ...sections.flatMap(section => [
      `/${section}`,
      ...catalog[section].map(({ slug }) => `/${section}/${slug}`),
    ]),
    ...catalog.templates.map(({ slug }) => `/preview/${slug}`),
  ];
}

export default defineConfig(({ command }) => ({
  optimizeDeps: {
    include: command === "serve" ? [...new Set([
      ...externalImports(fileURLToPath(new URL("./src/", import.meta.url))),
      ...externalImports(join(registryRoot, "src")),
    ])] : [],
  },
  plugins: [
    react(),
    tailwindcss(),
    {
      name: "liquid-glass-document-routes",
      apply: "build",
      generateBundle() {
        // Only document URLs use the client entry page. Missing assets remain 404s.
        const rules = documentRoutes().flatMap(path => [`${path} / 200`, `${path}/ / 200`]);
        this.emitFile({ type: "asset", fileName: "_redirects", source: rules.join("\n") + "\n" });
      },
    },
    {
      name: "liquid-glass-registry",
      generateBundle() {
        const directory = join(registryRoot, "public", "r");
        for (const file of readdirSync(directory)) {
          this.emitFile({ type: "asset", fileName: `r/${file}`, source: readFileSync(join(directory, file)) });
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
