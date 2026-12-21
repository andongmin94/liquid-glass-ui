import { createPress, type WakuPlugin } from "fumapress";
import glisseStyles from "glisse/styles.css?url";
import { catalog, documentPaths, pageFor } from "./src/catalog-data";
import { templateExamples } from "./src/demos/templates";
import Home from "./src/home";
import { App } from "./src/site";
import Workbench from "./src/workbench";

const themeScript = `
(() => {
  let mode = location.pathname.startsWith("/preview/") ? new URLSearchParams(location.search).get("mode") : null;
  if (mode !== "light" && mode !== "dark") {
    try { mode = localStorage.getItem("liquid-glass-mode"); } catch {}
  }
  if (mode === "light" || mode === "dark") document.documentElement.dataset.lqPreference = mode;
})();
`;

// Resolve each screen on the server so its first HTML and client imports agree.
async function CatalogPage({ path }: { path: string }) {
  const page = pageFor(path);
  if (page.preview) {
    const Screen = await templateExamples[page.preview.slug].load();
    return <App page={page} screen={{ kind: "preview", Screen }} />;
  }
  if (path === "/") return <App page={page} screen={{ kind: "home", Screen: Home }} />;
  if (path === "/theme") return <App page={page} screen={{ kind: "theme", Screen: Workbench }} />;
  return <App page={page} />;
}

const catalogPages: WakuPlugin = {
  name: "liquid-glass-catalog",
  waku: {
    createPages({ createPage }) {
      for (const path of [...documentPaths, "/404"]) {
        const { title, description } = pageFor(path);
        createPage({
          path,
          component: CatalogPage,
          data: { title, description, noindex: path === "/404" },
        });
      }
    },
  },
};

export default createPress({ files: [] }, { mode: "force-static" })
  .plugins(catalogPages)
  .config({
    preset: [],
    site: { name: "Liquid Glass UI", baseUrl: catalog.registryOrigin },
    ui: {
      providerProps: { search: { enabled: false }, theme: { enabled: false } },
      renderRoot: ({ children, head }) => (
        <html lang="en" suppressHydrationWarning>
          <head>
            {/* Glisse recognizes this id and won't insert a second style before hydration. */}
            <link id="glisse-styles" rel="stylesheet" href={glisseStyles} />
            {head}
            <meta name="theme-color" content="#182b26" />
            <meta name="color-scheme" content="light dark" />
            <script dangerouslySetInnerHTML={{ __html: themeScript }} />
            <link rel="icon" type="image/png" href="/glass-mark.png" />
          </head>
          <body>
            <div id="root">{children}</div>
          </body>
        </html>
      ),
    },
  });
