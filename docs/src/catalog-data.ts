import catalog from "@liquid-glass/registry/catalog";

export { catalog };
export type Category = "components" | "charts" | "templates";
export type Entry =
  | (typeof catalog.components)[number]
  | (typeof catalog.charts)[number]
  | (typeof catalog.templates)[number];
export const categories: Category[] = ["components", "charts", "templates"];
export const groups = {
  components: {
    title: "Components",
    description: "Controls, navigation and surfaces for building a glass interface.",
  },
  charts: {
    title: "Charts",
    description: "Explore comparisons, trends and distributions with your own data.",
  },
  templates: {
    title: "Templates",
    description: "Complete screens with working data, forms and navigation.",
  },
};
export const entries = categories.flatMap((category) =>
  catalog[category].map((entry) => ({ category, entry })),
);
export const detailUrl = (category: Category, entry: Entry) => "/" + category + "/" + entry.slug;

export function searchRank(entry: Entry, query: string) {
  const compact = (value: string) => value.toLowerCase().replace(/[\s_-]+/g, "");
  const needle = compact(query);
  const names = [compact(entry.title), compact(entry.slug)];
  if (names.includes(needle)) return 0;
  if (names.some((name) => name.startsWith(needle))) return 1;
  if (names.some((name) => name.includes(needle))) return 2;
  return entry.description.toLowerCase().includes(query.toLowerCase()) ? 3 : -1;
}

const homeDescription =
  "Liquid Glass UI is a Glisse-powered shadcn registry for React. Explore components, charts and complete page templates.";
const themeDescription = "Tune the material and copy its scoped CSS for your app.";

export const documentPaths = [
  "/",
  "/theme",
  ...categories.map((category) => `/${category}`),
  ...entries.map(({ category, entry }) => detailUrl(category, entry)),
  ...catalog.templates.map(({ slug }) => `/preview/${slug}`),
];

export function pageFor(pathname: string) {
  const path = pathname.replace(/\/+$/, "") || "/";
  const [, section, slug, extra] = path.split("/");
  const category = extra === undefined ? categories.find((entry) => entry === section) : undefined;
  const entry = category && catalog[category].find((item) => item.slug === slug);
  const preview =
    section === "preview" && extra === undefined
      ? catalog.templates.find((item) => item.slug === slug)
      : undefined;
  const listing = category && slug === undefined ? category : undefined;
  const details = preview ?? entry ?? (listing ? groups[listing] : undefined);
  const name =
    (preview ? `${preview.title} preview` : details?.title) ??
    (path === "/theme" ? "Theme workbench" : path === "/" ? undefined : "Page not found");
  const description =
    details?.description ?? (path === "/theme" ? themeDescription : homeDescription);
  return {
    path,
    category,
    entry,
    listing,
    preview,
    title: name ? `${name} · Liquid Glass UI` : "Liquid Glass UI",
    description,
  };
}

export const run = (...names: string[]) => {
  const origin = (import.meta.env.VITE_REGISTRY_URL || catalog.registryOrigin).replace(/\/+$/, "");
  return "npx shadcn@latest add " + names.map((name) => origin + "/r/" + name + ".json").join(" ");
};

const families: Record<Category, Record<string, string>> = {
  components: {
    Actions: "button toggle toggle-group toolbar",
    "Forms & selection":
      "calendar checkbox combobox date-picker field fieldset form input input-group input-otp label number-field radio-group select slider switch textarea",
    "Menus & overlays":
      "alert-dialog command context-menu dialog drawer dropdown-menu hover-card menubar popover sheet tooltip",
    Navigation: "breadcrumb navigation-menu pagination sidebar tabs",
    "Content & layout":
      "accordion avatar badge card carousel collapsible image-card marquee resizable scroll-area separator",
    "Data & feedback": "alert chart data-table meter progress skeleton sonner table toast",
  },
  charts: {
    Growth: "chart-revenue-target chart-signup-conversion chart-channel chart-conversion",
    Operations:
      "chart-service-latency chart-release-activity chart-build-duration chart-install-diagnostics",
    Planning: "chart-delivery-capacity chart-work-allocation",
  },
  templates: {
    Workspaces:
      "template-dashboard template-analytics template-settings template-data-manager template-cms",
    Publishing: "template-blog template-blog-post",
    Showcase: "template-landing template-portfolio template-link-hub",
  },
};

export function catalogSections(category: Category) {
  return Object.entries(families[category]).map(([title, slugs]) => {
    const members = new Set(slugs.split(" "));
    return { title, items: catalog[category].filter((item) => members.has(item.slug)) };
  });
}
