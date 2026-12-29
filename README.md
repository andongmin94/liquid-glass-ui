# Liquid Glass UI

A Glisse-powered shadcn registry for React 19, TypeScript and Tailwind CSS 4. The catalog contains 57 components, 10 charts and 10 complete page templates.

[Documentation](https://liquid-glass-ui.andongmin.com/) · [Theme workbench](https://liquid-glass-ui.andongmin.com/theme) · [Full-screen dashboard](https://liquid-glass-ui.andongmin.com/preview/template-dashboard) · [Registry index](https://liquid-glass-ui.andongmin.com/r/registry.json)

![Liquid Glass UI catalog with a live material preview](docs/preview.png)

Each documentation page includes an interactive preview, a copyable CLI command, and usage code. Use the photo control to see the material over a landscape and a neutral surface.

The library cards show captures of the actual demos. With the development server running, use `npx playwright install chromium` and `npm run capture-previews --workspace @liquid-glass/docs` to refresh them. Append `-- badge tabs` to update individual demos.

<details>
<summary>Artwork and typography</summary>

The documentation and registry use [Pretendard Variable](docs/public/font-licenses/pretendard.txt) for English and Korean. Code uses the system monospace stack. The shared glass stylesheet loads only the font subsets needed for the text on screen.

The registry scopes its font to Liquid Glass controls and theme containers. Set `--lg-font-sans` on your `GlassTheme` class to use your own typeface. Editorial and portfolio templates also support `--lg-font-serif` as an optional override.

The [optical glass study](docs/public/optical-glass.webp) on the home page was created with ImageGen.

The [lake photograph](docs/public/material-lake.webp) was generated with the built-in ImageGen tool using this prompt.

> Wide editorial photograph of a rocky alpine lakeshore in cool turquoise and deep pine with sunlit amber granite entering from the right. Water ripples stretch horizontally across the clear middle. Natural daylight, crisp photographic detail. Full-bleed landscape backdrop for a liquid glass material preview. No graphics, text, people, or borders.

</details>

## Add a button

Run this in a React 19 and Tailwind CSS 4 Next.js or Vite project with a shadcn `components.json`. Run `npx shadcn@latest init` first if the project needs one.

```sh
npx shadcn@latest add https://liquid-glass-ui.andongmin.com/r/button.json
```

```tsx
"use client";

import { Button } from "@/components/liquid-glass/button";

export default function SaveAction() {
  return <Button variant="primary" onClick={() => console.log("Save")}>Save changes</Button>;
}
```

Use `loading` and `complete` to switch visual states. Pass `loadingLabel` and `completeLabel` together with the idle label so the button can reserve space for all three. The registry writes beneath the `components` alias in `components.json`.

## Add a chart or page

```sh
npx shadcn@latest add https://liquid-glass-ui.andongmin.com/r/chart-revenue-target.json
npx shadcn@latest add https://liquid-glass-ui.andongmin.com/r/template-settings.json
```

```tsx
import { ChartRevenueTarget, type RevenuePoint } from "@/components/liquid-glass/charts/chart-revenue-target";

const data: RevenuePoint[] = [
  { label: "Jan", revenue: 1200, target: 1000 },
  { label: "Feb", revenue: 850, target: 1000 },
];

export default function RevenuePage() {
  return <ChartRevenueTarget data={data} currency="USD" />;
}
```

```tsx
import { SettingsTemplate } from "@/components/liquid-glass/templates/template-settings";

export default function SettingsPage() {
  return <SettingsTemplate />;
}
```

Each template is a portable React screen. Export it from a Next.js route or render it in a Vite app. Try the built-in sample data, then supply the screen's typed data and callbacks. In Next.js, pass browser event handlers from a client component.

[Try the revenue chart](https://liquid-glass-ui.andongmin.com/charts/chart-revenue-target) · [Open the settings template full screen](https://liquid-glass-ui.andongmin.com/preview/template-settings)

## Scope your tokens

```css
.my-glass-theme {
  --lg-accent: #5742a6;
  --lg-accent-foreground: #fff;
  --lg-opacity: 76%;
  --lg-blur: 16px;
  --lg-radius: 18px;
}
```

```tsx
import { GlassTheme } from "@/components/liquid-glass/glass-theme";
import { Button } from "@/components/liquid-glass/button";

export default function ScopedAction() {
  return <GlassTheme mode="system" className="my-glass-theme">
    <Button variant="primary">Continue</Button>
  </GlassTheme>;
}
```

Keep overrides in your own stylesheet and use a token class on `GlassTheme`. The class and inline custom properties are shared with the portal host for menus, popovers, and dialogs. Light and dark modes are available explicitly as well. The registry installs namespaced source files and keeps the consumer stylesheet as the place for custom overrides.

`mode="system"` follows the operating system. If your app remembers a theme choice, set `data-lq-preference="light"` or `data-lq-preference="dark"` on `<html>` before first paint. System-mode containers and their open menus follow that choice.

## Develop locally

Use Node.js 26.15.1 and npm. The registry and Fumapress documentation share one workspace lockfile. Run these commands from the repository root.

```sh
npm ci
npm run dev
```

Open the [local docs](http://127.0.0.1:4173/). Install commands use the public registry even when you browse locally. To test unpublished items, set `VITE_REGISTRY_URL` to your local server URL before starting Vite.

| Project | Source | Build |
| --- | --- | --- |
| [Registry](registry/) | Installable components, charts, templates, catalog and JSON builder | `npm run registry:build` writes the shadcn index and items to `registry/public/r/`. |
| [Documentation](docs/) | Fumapress, interactive demos, theme workbench and preview assets | `npm run build` builds the registry and the site, including its `/r/` endpoints, in `docs/dist/public/`. |

The demos import the registry workspace directly. Copyable usage examples use the component paths installed in a consumer app.

The [Verify workflow](.github/workflows/ci.yml) runs on pull requests and pushes to `main`. Run its core checks locally with the following commands.

```sh
npm run lint
npm run typecheck
npm run build
npm run check:budget --prefix docs
npx playwright install chromium
npm test
npm run consumer:verify --prefix registry
npm audit --audit-level=high
```

The consumer check installs a button, pagination, a chart and a settings page into fresh Vite and Next.js apps. It verifies that installation preserves custom tokens before building both apps.

Select `comprehensive` in **Actions → Verify → Run workflow** for nine Ubuntu jobs. Alongside the main check, five documentation jobs cover desktop light, mobile dark, Chromium reflow at 320px, Firefox desktop and WebKit mobile. Three jobs install every registry item independently in Vite and Next.js. See [verify.sh](.github/verify.sh) for the commands. To run one installation shard locally after building the registry, use `npm run independent:verify --prefix registry -- --shard=1/3`.

The shared checks run every site's hosting policy against local Wrangler. They test keyboard entry, IME events, blocked storage, accessibility and display preferences in the browser. Installed app tests cover editable and read-only OTP paste, LTR and RTL submenus, table selection through pagination, filtering and sorting, and exact values and narrow tooltips after chart data changes. Independent builds import the installed modules in both Next.js and Vite. Pages that require Next.js run there.

The [Published registry workflow](.github/workflows/verify-published-registry.yml) waits up to ten minutes for the deployed commit and home page modules. It compares each registry file with the build, opens a dialog, chart and CMS, and checks Popover in mobile Chromium. Run `npm run test:smoke --prefix docs` after building locally, or set `DOCS_TEST_URL` to the URL of a running preview.

## Catalog and hosting

Glisse supplies the glass refraction, highlights and press motion. Liquid Glass UI provides scoped material tokens, the interaction primitives and their design, chart compositions, full screens and documentation. Base UI supplies the keyboard and focus behavior of compound controls, and Recharts provides chart rendering. The BaaS console informed the use of glass for navigation and focused controls, with readable surfaces for charts, tables, and forms.

[catalog.json](registry/catalog.json) records the upstream main commits and the source registry name for each item. [Catalog audit](docs/catalog-audit.md) describes the source, live deployment and navigation comparison.

The generated registry defaults to `https://liquid-glass-ui.andongmin.com`. Set the build environment variable `REGISTRY_URL` to use a different origin. Set `VITE_REGISTRY_URL` as well if documentation on another origin should display commands for that registry.

Cloudflare Workers serves `docs/dist/public/` on `liquid-glass-ui.andongmin.com`. Fumapress renders documentation and preview routes from the catalog into static HTML and navigation payloads. React loads each interactive demo in the browser. The site serves extensionless page URLs and registry JSON under `/r/`. Missing routes and assets return HTTP 404. [Wrangler configuration](docs/wrangler.jsonc)

Each push to `main` triggers Cloudflare Workers Builds. Set `NODE_VERSION=26.15.1` in Workers Builds to match the root `.nvmrc`. The build runs `npm run build` from the repository root, then publishes the site and registry with `npm run deploy:cloudflare`. The Cloudflare check on the GitHub commit links to the build log.

The project uses the [MIT license](LICENSE). See [third-party notices](registry/THIRD_PARTY_NOTICES.md) for Glisse and adapted shadcn and reference code.
