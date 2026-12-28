import { defineConfig } from "vite";
import press from "fumapress/vite";
import tailwindcss from "@tailwindcss/vite";
import { readFileSync } from "node:fs";
import { basename } from "node:path";
import {
  getComponentDependencies,
  getGeneratedRegistryFiles,
  getRegistryDocument,
} from "@liquid-glass/registry/builder";

export default defineConfig({
  define: { __COMPONENT_DEPENDENCIES__: JSON.stringify(getComponentDependencies()) },
  environments: {
    // Discover dependencies of lazy demos up front so switching demos never reloads Vite.
    client: {
      optimizeDeps: { entries: ["src/**/*.tsx"] },
      build: {
        rolldownOptions: {
          output: {
            codeSplitting: {
              groups: [
                { name: "react", test: /[\\/]node_modules[\\/](react|react-dom|scheduler)[\\/]/ },
                {
                  name: "navigation",
                  test: /[\\/]@base-ui[\\/]react[\\/](navigation-menu|dialog|popover|collapsible)[\\/]/,
                },
                {
                  name: "docs-shell",
                  test: /[\\/]src[\\/](doc-surfaces|catalog-view)\.tsx$/,
                },
              ],
            },
          },
        },
      },
    },
  },
  plugins: [
    press(),
    tailwindcss(),
    {
      name: "liquid-glass-registry",
      enforce: "pre",
      generateBundle() {
        if (this.environment.name !== "client") return;
        for (const file of getGeneratedRegistryFiles()) {
          this.emitFile({
            type: "asset",
            fileName: `r/${basename(file)}`,
            source: readFileSync(file),
          });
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
});
