# Liquid Glass UI

A Glisse-powered shadcn registry for React 19, TypeScript and Tailwind CSS 4. The catalog contains 57 components, 10 charts and 10 complete page templates.

![Liquid Glass UI catalog with a live material preview](docs/preview.png)

## Run the registry

```sh
npm ci
npm run dev
```

Open the [docs](http://127.0.0.1:4173/), [theme workbench](http://127.0.0.1:4173/theme), or [full-screen dashboard](http://127.0.0.1:4173/preview/template-dashboard). The docs include an interactive preview, a copyable CLI command, and usage code for every item.

Component previews load their own example and usage snippet on demand. Use the photo control to compare a material over a landscape and a neutral surface.

<details>
<summary>Preview photograph</summary>

The [lake photograph](public/material-lake.webp) was generated with the built-in ImageGen tool using this prompt.

> Wide editorial photograph of a rocky alpine lakeshore in cool turquoise and deep pine with sunlit amber granite entering from the right. Water ripples stretch horizontally across the clear middle. Natural daylight, crisp photographic detail. Full-bleed landscape backdrop for a liquid glass material preview. No graphics, text, people, or borders.

</details>

## Add a button

In a React 19 and Tailwind 4 Next.js or Vite project, run `npx shadcn@latest init` if the project needs a shadcn configuration. Then run this from the consumer project while the registry is running.

```sh
npx shadcn@latest add http://127.0.0.1:4173/r/button.json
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
npx shadcn@latest add http://127.0.0.1:4173/r/chart-revenue-target.json
npx shadcn@latest add http://127.0.0.1:4173/r/template-settings.json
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

[Try the revenue chart](http://127.0.0.1:4173/charts/chart-revenue-target) · [Open the settings template full screen](http://127.0.0.1:4173/preview/template-settings)

## Scope your tokens

```css
.my-glass-theme {
  --lg-accent: #5742a6;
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

## Catalog and static hosting

Glisse supplies the glass refraction, highlights and press motion. Liquid Glass UI provides scoped material tokens, the interaction primitives and their design, chart compositions, full screens and documentation. Base UI supplies the keyboard and focus behavior of compound controls, and Recharts provides chart rendering. The BaaS console informed the use of glass for navigation and focused controls, with readable surfaces for charts, tables, and forms.

[catalog.json](catalog.json) records the upstream main commits and the source registry name for each item. [Catalog audit](docs/catalog-audit.md) describes the source, live deployment and navigation comparison.

`npm run build` produces a static site and shadcn JSON in `dist/`. For hosting, set `REGISTRY_URL` and `VITE_REGISTRY_URL` to the public origin when building. Configure the host to serve existing files first and fall back to `index.html` for docs and preview routes. `npm run registry:build` builds only the JSON.

The project uses the [MIT license](LICENSE). See [third-party notices](THIRD_PARTY_NOTICES.md) for Glisse and adapted shadcn and reference code.
