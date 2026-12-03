import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";
import { getRegistryDocument } from "./scripts/registry.mjs";

// Vite discovers import.meta.glob demos only when someone visits them. Prepare
// their library entry points together so opening a new demo won't reload its peers.
function demoDependencies() {
  const src = fileURLToPath(new URL("./src/", import.meta.url));
  const packages = new Set<string>();
  for (const path of readdirSync(src, { recursive: true, encoding: "utf8" })) {
    if (!/\.tsx?$/.test(path)) continue;
    const source = readFileSync(join(src, path), "utf8");
    for (const { fileName } of ts.preProcessFile(source, true, true).importedFiles) {
      if (!fileName.startsWith(".") && !fileName.startsWith("@/")) packages.add(fileName);
    }
  }
  return [...packages];
}

export default defineConfig(({ command }) => ({
  optimizeDeps: { include: command === "serve" ? demoDependencies() : [] },
  plugins: [
    react(),
    tailwindcss(),
    {
      name: "liquid-glass-registry",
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
