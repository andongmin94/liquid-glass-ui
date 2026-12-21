import type { ComponentType } from "react";

type ChartDemo = { Demo: ComponentType; code: string; options: string };
type ChartDemoOptions = Omit<ChartDemo, "Demo"> & { load: () => Promise<ComponentType> };

function lazyDemo({ load, ...metadata }: ChartDemoOptions) {
  return Object.assign(async () => ({ ...metadata, Demo: await load() }), metadata);
}

function example(slug: string, component: string, point: string, rows: string, extra = "") {
  return `"use client";

import { ${component}, type ${point} } from "@/components/liquid-glass/charts/${slug}";

const data: ${point}[] = [
${rows}
];

export function Example() {
  return <${component} data={data}${extra} />;
}`;
}

export const chartDemoLoaders: Record<string, ReturnType<typeof lazyDemo>> = {
  chart: lazyDemo({
    load: () => import("./chart-preview").then(({ ChartPrimitiveDemo }) => ChartPrimitiveDemo),
    options:
      "Set config labels and colors, then compose Recharts axes and series. Each config key becomes a local --color-* variable. ChartTooltip and ChartLegend accept Recharts props.",
    code: `"use client";

import { Bar, BarChart, XAxis, YAxis } from "recharts";
import { ChartContainer, ChartLegend, ChartTooltip, type ChartConfig } from "@/components/liquid-glass/charts/chart";

const data = [
  { period: "Mon", visits: 122 },
  { period: "Tue", visits: 148 },
  { period: "Wed", visits: 179 },
];
const config = {
  visits: { label: "Visits", color: "var(--lq-plot-first)" },
} satisfies ChartConfig;

export function DailyVisits() {
  return (
    <ChartContainer config={config} aria-label="Daily visits">
      <BarChart data={data} accessibilityLayer>
        <XAxis dataKey="period" />
        <YAxis width={40} />
        <ChartTooltip />
        <ChartLegend />
        <Bar dataKey="visits" fill="var(--color-visits)" isAnimationActive={false} />
      </BarChart>
    </ChartContainer>
  );
}`,
  }),
  "chart-revenue-target": lazyDemo({
    load: () =>
      import("@liquid-glass/registry/components/charts/chart-revenue-target").then(
        ({ ChartRevenueTarget }) => ChartRevenueTarget,
      ),
    options:
      "Pass revenue and target in currency units and use null for an unobserved value. The dashed line and per-period variance follow Show target. Set currency, locale, initialShowTarget, or groups for a period selector.",
    code: example(
      "chart-revenue-target",
      "ChartRevenueTarget",
      "RevenuePoint",
      '  { label: "Week 1", revenue: 6380, target: 7000 },\n  { label: "Week 2", revenue: 8210, target: 7500 },\n  { label: "Week 3", revenue: null, target: 8000 },',
      ' currency="USD"',
    ),
  }),
  "chart-conversion": lazyDemo({
    load: () =>
      import("@liquid-glass/registry/components/charts/chart-conversion").then(
        ({ ChartConversion }) => ChartConversion,
      ),
    options:
      "Supply visit totals and converted visits per period. Periods with no valid rate leave gaps. The detailed scale starts at zero and fits the data. Choose Full range to compare against a 100% scale. Set groups for a period selector.",
    code: example(
      "chart-conversion",
      "ChartConversion",
      "ConversionPoint",
      '  { label: "Mon", visits: 445, converted: 37 },\n  { label: "Tue", visits: 510, converted: 61 },\n  { label: "Wed", visits: null, converted: null },\n  { label: "Thu", visits: 518, converted: 79 },',
    ),
  }),
  "chart-channel": lazyDemo({
    load: () =>
      import("@liquid-glass/registry/components/charts/chart-channel").then(
        ({ ChartChannel }) => ChartChannel,
      ),
    options:
      "Supply aggregated visits and converted visits for each channel. The selected metric ranks the bars and exact data rows. Each tooltip includes the corresponding counts or rate. Set groups to compare reporting periods.",
    code: example(
      "chart-channel",
      "ChartChannel",
      "ChannelPoint",
      '  { channel: "Organic", visits: 9470, converted: 486 },\n  { channel: "Direct", visits: 8011, converted: 420 },\n  { channel: "Referral", visits: 6297, converted: 404 },',
    ),
  }),
  "chart-signup-conversion": lazyDemo({
    load: () =>
      import("@liquid-glass/registry/components/charts/chart-signup-conversion").then(
        ({ ChartSignupConversion }) => ChartSignupConversion,
      ),
    options:
      "Supply stages in sequence with cumulative people counts. The chart highlights the largest drop in people and the exact data table records each stage-to-stage conversion. Set groups for a cohort selector.",
    code: example(
      "chart-signup-conversion",
      "ChartSignupConversion",
      "SignupConversionPoint",
      '  { stage: "Visited", people: 820 },\n  { stage: "Started", people: 601 },\n  { stage: "Verified", people: 416 },\n  { stage: "Activated", people: 289 },',
    ),
  }),
  "chart-service-latency": lazyDemo({
    load: () =>
      import("@liquid-glass/registry/components/charts/chart-service-latency").then(
        ({ ChartServiceLatency }) => ChartServiceLatency,
      ),
    options:
      "Supply p50Ms and p95Ms in milliseconds. Set budgetMs to draw the threshold, identify breaches, and see each p95 difference from the budget. Set groups for the service selector and locale for value formatting.",
    code: example(
      "chart-service-latency",
      "ChartServiceLatency",
      "ServiceLatencyPoint",
      '  { label: "Mon", p50Ms: 80, p95Ms: 210 },\n  { label: "Tue", p50Ms: 79, p95Ms: 226 },\n  { label: "Wed", p50Ms: 104, p95Ms: 340 },',
      " budgetMs={300}",
    ),
  }),
  "chart-build-duration": lazyDemo({
    load: () =>
      import("@liquid-glass/registry/components/charts/chart-build-duration").then(
        ({ ChartBuildDuration }) => ChartBuildDuration,
      ),
    options:
      "Supply paired coldSeconds and cachedSeconds, then set budgetSeconds. Use Visible series to spotlight either build type. The paired view shows the time saved on each run.",
    code: example(
      "chart-build-duration",
      "ChartBuildDuration",
      "BuildDurationPoint",
      '  { label: "B1", coldSeconds: 210, cachedSeconds: 108 },\n  { label: "B2", coldSeconds: 195, cachedSeconds: 102 },\n  { label: "B3", coldSeconds: 238, cachedSeconds: 114 },',
      " budgetSeconds={220}",
    ),
  }),
  "chart-release-activity": lazyDemo({
    load: () =>
      import("@liquid-glass/registry/components/charts/chart-release-activity").then(
        ({ ChartReleaseActivity }) => ChartReleaseActivity,
      ),
    options:
      "Supply installs and updates for each release. Choose Counts to compare volume or Share to compare each release's mix. The tooltip gives the total actions behind the plotted values. Set groups for a release period selector.",
    code: example(
      "chart-release-activity",
      "ChartReleaseActivity",
      "ReleaseActivityPoint",
      '  { release: "1.6", installs: 148, updates: 62 },\n  { release: "1.7", installs: 232, updates: 104 },\n  { release: "1.8", installs: 196, updates: 88 },',
    ),
  }),
  "chart-delivery-capacity": lazyDemo({
    load: () =>
      import("@liquid-glass/registry/components/charts/chart-delivery-capacity").then(
        ({ ChartDeliveryCapacity }) => ChartDeliveryCapacity,
      ),
    options:
      "Supply planned and delivered amounts per period. Signed variance measures delivered minus planned around zero, with separate colors for periods above and below plan. Set groups for a team selector.",
    code: example(
      "chart-delivery-capacity",
      "ChartDeliveryCapacity",
      "DeliveryCapacityPoint",
      '  { period: "Sprint 1", planned: 32, delivered: 28 },\n  { period: "Sprint 2", planned: 36, delivered: 39 },\n  { period: "Sprint 3", planned: 34, delivered: 31 },',
    ),
  }),
  "chart-install-diagnostics": lazyDemo({
    load: () =>
      import("@liquid-glass/registry/components/charts/chart-install-diagnostics").then(
        ({ ChartInstallDiagnostics }) => ChartInstallDiagnostics,
      ),
    options:
      "Supply sequential stages in milliseconds. The chart highlights the slowest stage and shows its share of total time. The selector changes the units in the plot, tooltip, and table. Set groups for multiple installation environments.",
    code: example(
      "chart-install-diagnostics",
      "ChartInstallDiagnostics",
      "InstallDiagnosticsPoint",
      '  { stage: "Resolve", durationMs: 120 },\n  { stage: "Download", durationMs: 840 },\n  { stage: "Transform", durationMs: 210 },\n  { stage: "Write", durationMs: 90 },',
    ),
  }),
  "chart-work-allocation": lazyDemo({
    load: () =>
      import("@liquid-glass/registry/components/charts/chart-work-allocation").then(
        ({ ChartWorkAllocation }) => ChartWorkAllocation,
      ),
    options:
      "Supply workstream labels and planned hours. The center shows total hours. Select a legend entry or a slice to inspect its hours and share, then select it again to return to the total. Set groups for a reporting period selector.",
    code: example(
      "chart-work-allocation",
      "ChartWorkAllocation",
      "WorkAllocationPoint",
      '  { workstream: "Product", hours: 64 },\n  { workstream: "Infrastructure", hours: 47 },\n  { workstream: "Support", hours: 28 },',
    ),
  }),
};
