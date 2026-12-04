# Catalog scope

The comparison used both latest `main` revisions and the live registry indexes. The [catalog](../registry/catalog.json) provides each item’s original name and the pinned commits used for this comparison.

| Source | Installable components | Components in docs | Chart blocks | Templates |
| --- | ---: | ---: | ---: | ---: |
| Neobrutal UI | 47 | 49 | 8 | 6 |
| Neumorphism UI | 56 | 56 | 8 | 8 |
| Liquid Glass UI union | 57 | 57 | 10 | 10 |

## Inputs and mappings

- Neobrutal UI registry definitions live in `registry/src/data/registry.ts` and `registry/src/data/chart-recipes.ts`. The 47 installable components comprise 46 `registry:ui` entries and Data Table, published as a `registry:block`. The docs add Combobox and Date Picker compositions. Both are installable registry items in Neumorphism UI. The chart gallery and six template families confirm the published entries. [Pinned source](https://github.com/andongmin94/neobrutal-ui/tree/7c8689ed32381039c40e0e40080180089f1cccff) · [Live registry](https://neobrutal-ui.andongmin.com/r/registry.json)
- Neumorphism UI defines its registry in `registry/catalog.json`. Its main docs directory and extra component docs, chart workbench, and template routes were checked alongside the deployed registry. [Pinned source](https://github.com/andongmin94/neumorphism-ui/tree/ac542bdc6cd2b71a06018786fa63a313b784f91b) · [Live registry](https://neumorphism-ui.andongmin.com/r/registry.json)
- The two revenue recipes share `chart-revenue-target`. The signup funnel and conversion time series remain separate. The reusable `chart` primitive counts as a component.
- The two versions of CMS, portfolio, blog and link hub map to four templates. Blog Post covers the standalone Neumorphism template and the Neobrutal Blog’s article route. Dashboard and Analytics both have their own templates.
- Select and Combobox remain separate, as do the Sonner queue and the standalone Toast primitive.

The registry index adds a `glass-theme` support item. It is installed transitively and excluded from the three catalog counts.

Both reference repositories separate `docs/` (Fumapress) and `registry/` into projects. Liquid Glass UI keeps its application and demos in `docs/` and its installable React source and catalog in `registry/`. The Vite app imports that workspace catalog, and each shadcn item is published under `/r/`.

The [BaaS console at d87f779](https://github.com/andongmin94/BaaS/tree/d87f779/apps/console) was the product reference for glass chrome, solid content surfaces, and a Glisse button composed with Base UI.

## Local verification

- The upstream name mappings and all 78 served registry items were checked against the shadcn schemas. All 77 documentation routes rendered their demo, install command, usage and options.
- shadcn 4.23.1 installed Button and Revenue Target into separate clean Vite apps, and Settings into a clean Next.js app. Each built successfully. Both frameworks also built and rendered with all three items installed together.
- Adding more items preserved the custom tokens in the consumer’s stylesheet. The compiled apps showed the expected scoped values on the themed control and portal host while preserving the neighboring host button.
- Chrome checks covered all chart previews at desktop light and narrow mobile dark widths, all full-screen templates at desktop and mobile widths, and representative menu bounds, dialog focus return, long text, save geometry and forced-colors behavior.
