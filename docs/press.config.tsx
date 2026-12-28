import { createPress, type HeadTag, type WakuPlugin } from "fumapress";
import { robotsPlugin } from "fumapress/plugins/robots";
import { sitemapPlugin } from "fumapress/plugins/sitemap";
import glisseStyles from "glisse/styles.css?url";
import { catalog, documentPaths, pageFor } from "./src/catalog-data";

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
    const { FullPreview } = await import("./src/full-preview");
    return <FullPreview slug={page.preview.slug} />;
  }
  const { App } = await import("./src/site");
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
  .plugins(catalogPages, sitemapPlugin(), robotsPlugin())
  .config({
    preset: [],
    site: { name: "Liquid Glass UI", baseUrl: catalog.registryOrigin },
    head({ path }): HeadTag[] {
      if (!path)
        return [
          { tag: "meta", attrs: { property: "og:type", content: "website" } },
          { tag: "meta", attrs: { property: "og:site_name", content: "Liquid Glass UI" } },
          {
            tag: "meta",
            attrs: { property: "og:image", content: catalog.registryOrigin + "/glass-mark.png" },
          },
          { tag: "meta", attrs: { name: "twitter:card", content: "summary" } },
        ];
      const { title, description } = pageFor(path);
      return [
        { tag: "meta", attrs: { property: "og:title", content: title } },
        { tag: "meta", attrs: { property: "og:description", content: description } },
        { tag: "meta", attrs: { name: "twitter:title", content: title } },
        { tag: "meta", attrs: { name: "twitter:description", content: description } },
      ];
    },
    ui: {
      providerProps: { search: { enabled: false }, theme: { enabled: false } },
      renderRoot: ({ children, head }) => (
        <html lang="en" suppressHydrationWarning>
          <head>
            {/* Glisse recognizes this id and won't insert a second style before hydration. */}
            <link id="glisse-styles" rel="stylesheet" href={glisseStyles} />
            {head}
            <meta name="theme-color" content="#0a265a" />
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
