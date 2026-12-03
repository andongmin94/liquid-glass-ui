import type { ComponentType } from "react";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { ChartContainer, ChartLegend, ChartTooltip, type ChartConfig } from "../components/liquid-glass/charts/chart";
import { ChartBuildDuration } from "../components/liquid-glass/charts/chart-build-duration";
import { ChartChannel } from "../components/liquid-glass/charts/chart-channel";
import { ChartConversion } from "../components/liquid-glass/charts/chart-conversion";
import { ChartDeliveryCapacity } from "../components/liquid-glass/charts/chart-delivery-capacity";
import { ChartInstallDiagnostics } from "../components/liquid-glass/charts/chart-install-diagnostics";
import { ChartReleaseActivity } from "../components/liquid-glass/charts/chart-release-activity";
import { ChartRevenueTarget } from "../components/liquid-glass/charts/chart-revenue-target";
import { ChartServiceLatency } from "../components/liquid-glass/charts/chart-service-latency";
import { ChartSignupConversion } from "../components/liquid-glass/charts/chart-signup-conversion";
import { ChartWorkAllocation } from "../components/liquid-glass/charts/chart-work-allocation";

type ChartDemo = { Demo: ComponentType; code: string; options: string };
const visits = [{ period: "Mon", visits: 122 }, { period: "Tue", visits: 148 }, { period: "Wed", visits: 179 }];
const config = { visits: { label: "Visits", color: "var(--lq-plot-first)" } } satisfies ChartConfig;

function ChartPrimitiveDemo() {
  return (
    <ChartContainer config={config} aria-label="Daily visits">
      <BarChart data={visits} accessibilityLayer margin={{ top: 12, right: 8, left: 0 }}>
        <CartesianGrid vertical={false} strokeDasharray="3 4" />
        <XAxis dataKey="period" tickLine={false} axisLine={false} />
        <YAxis width={40} tickLine={false} axisLine={false} />
        <ChartTooltip />
        <ChartLegend />
        <Bar dataKey="visits" fill="var(--color-visits)" radius={[4, 4, 0, 0]} maxBarSize={52} isAnimationActive={false} />
      </BarChart>
    </ChartContainer>
  );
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

export const chartDemos: Record<string, ChartDemo> = {
  chart: {
    Demo: ChartPrimitiveDemo,
    options: "Set config labels and colors, then compose Recharts axes and series. Each config key becomes a local --color-* variable. ChartTooltip and ChartLegend accept Recharts props.",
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
  },
  "chart-revenue-target": {
    Demo: ChartRevenueTarget,
    options: "data accepts period labels and revenue/target values in currency units. Use null for an unobserved value. Set currency, locale, initialShowTarget, or groups for a period selector.",
    code: example("chart-revenue-target", "ChartRevenueTarget", "RevenuePoint",
      '  { label: "Week 1", revenue: 6380, target: 7000 },\n  { label: "Week 2", revenue: 8210, target: 7500 },\n  { label: "Week 3", revenue: null, target: 8000 },', ' currency="USD"'),
  },
  "chart-conversion": {
    Demo: ChartConversion,
    options: "Supply visit totals and converted visits per period. The rate uses measured pairs and leaves gaps for missing inputs or zero visits. Set groups for a period selector.",
    code: example("chart-conversion", "ChartConversion", "ConversionPoint",
      '  { label: "Mon", visits: 445, converted: 37 },\n  { label: "Tue", visits: 510, converted: 61 },\n  { label: "Wed", visits: null, converted: null },\n  { label: "Thu", visits: 518, converted: 79 },'),
  },
  "chart-channel": {
    Demo: ChartChannel,
    options: "Supply aggregated visits and converted visits for each channel. The metric selector switches between counts and a percentage. Set groups to compare reporting periods.",
    code: example("chart-channel", "ChartChannel", "ChannelPoint",
      '  { channel: "Organic", visits: 9470, converted: 486 },\n  { channel: "Direct", visits: 8011, converted: 420 },\n  { channel: "Referral", visits: 6297, converted: 404 },'),
  },
  "chart-signup-conversion": {
    Demo: ChartSignupConversion,
    options: "Supply stages in sequence with cumulative people counts. Use groups for a cohort selector. The exact data table shows losses and conversion between stages.",
    code: example("chart-signup-conversion", "ChartSignupConversion", "SignupConversionPoint",
      '  { stage: "Visited", people: 820 },\n  { stage: "Started", people: 601 },\n  { stage: "Verified", people: 416 },\n  { stage: "Activated", people: 289 },'),
  },
  "chart-service-latency": {
    Demo: ChartServiceLatency,
    options: "Supply p50Ms and p95Ms in milliseconds. Set budgetMs for the threshold, groups for the service selector, and locale for value formatting.",
    code: example("chart-service-latency", "ChartServiceLatency", "ServiceLatencyPoint",
      '  { label: "Mon", p50Ms: 80, p95Ms: 210 },\n  { label: "Tue", p50Ms: 79, p95Ms: 226 },\n  { label: "Wed", p50Ms: 104, p95Ms: 340 },', " budgetMs={300}"),
  },
  "chart-build-duration": {
    Demo: ChartBuildDuration,
    options: "Supply paired coldSeconds and cachedSeconds, then set budgetSeconds. Use Visible series to spotlight either build type.",
    code: example("chart-build-duration", "ChartBuildDuration", "BuildDurationPoint",
      '  { label: "B1", coldSeconds: 210, cachedSeconds: 108 },\n  { label: "B2", coldSeconds: 195, cachedSeconds: 102 },\n  { label: "B3", coldSeconds: 238, cachedSeconds: 114 },', " budgetSeconds={220}"),
  },
  "chart-release-activity": {
    Demo: ChartReleaseActivity,
    options: "Supply installs and updates for each release. Switch between counts and share. Set groups for a release period selector.",
    code: example("chart-release-activity", "ChartReleaseActivity", "ReleaseActivityPoint",
      '  { release: "1.6", installs: 148, updates: 62 },\n  { release: "1.7", installs: 232, updates: 104 },\n  { release: "1.8", installs: 196, updates: 88 },'),
  },
  "chart-delivery-capacity": {
    Demo: ChartDeliveryCapacity,
    options: "Supply planned and delivered amounts per period. Switch to Signed variance to compare differences around zero. Set groups for a team selector.",
    code: example("chart-delivery-capacity", "ChartDeliveryCapacity", "DeliveryCapacityPoint",
      '  { period: "Sprint 1", planned: 32, delivered: 28 },\n  { period: "Sprint 2", planned: 36, delivered: 39 },\n  { period: "Sprint 3", planned: 34, delivered: 31 },'),
  },
  "chart-install-diagnostics": {
    Demo: ChartInstallDiagnostics,
    options: "Supply sequential stages in milliseconds. The selector changes axis, metric, tooltip, and table units together. Set groups for multiple installation environments.",
    code: example("chart-install-diagnostics", "ChartInstallDiagnostics", "InstallDiagnosticsPoint",
      '  { stage: "Resolve", durationMs: 120 },\n  { stage: "Download", durationMs: 840 },\n  { stage: "Transform", durationMs: 210 },\n  { stage: "Write", durationMs: 90 },'),
  },
  "chart-work-allocation": {
    Demo: ChartWorkAllocation,
    options: "Supply workstream labels and planned hours. Select a legend entry or a slice to inspect its share. Set groups for a reporting period selector.",
    code: example("chart-work-allocation", "ChartWorkAllocation", "WorkAllocationPoint",
      '  { workstream: "Product", hours: 64 },\n  { workstream: "Infrastructure", hours: 47 },\n  { workstream: "Support", hours: 28 },'),
  },
};
