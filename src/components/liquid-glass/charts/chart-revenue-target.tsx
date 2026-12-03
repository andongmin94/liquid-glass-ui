"use client";

import { useState } from "react";
import { CartesianPlot, ChartFrame, ChartSelect, formatNumber, sum, useChartData, type ChartRecipeProps } from "./chart-frame";

export type RevenuePoint = { label: string; revenue: number | null; target: number | null };
export type RevenueTargetProps = ChartRecipeProps<RevenuePoint> & { currency?: string; initialShowTarget?: boolean };

const sample = [
  { label: "This month", data: [
    { label: "Week 1", revenue: 6380, target: 7000 },
    { label: "Week 2", revenue: 8210, target: 7500 },
    { label: "Week 3", revenue: 7570, target: 8000 },
    { label: "Week 4", revenue: 9650, target: 9000 },
  ] },
  { label: "Last month", data: [
    { label: "Week 1", revenue: 5920, target: 6000 },
    { label: "Week 2", revenue: 6430, target: 6500 },
    { label: "Week 3", revenue: 7200, target: 6900 },
    { label: "Week 4", revenue: 6920, target: 7200 },
  ] },
] satisfies { label: string; data: RevenuePoint[] }[];

export function ChartRevenueTarget({
  data, groups = sample, title = "Revenue vs. target", locale = "en-US",
  currency = "USD", initialShowTarget = true,
}: RevenueTargetProps) {
  const { rows, selector } = useChartData(data, groups, "Period");
  const [visibility, setVisibility] = useState<"show" | "hide">(initialShowTarget ? "show" : "hide");
  const money = formatNumber(locale, { style: "currency", currency });
  const compact = formatNumber(locale, { style: "currency", currency, notation: "compact" });
  const signed = formatNumber(locale, { style: "currency", currency, signDisplay: "exceptZero" });
  const count = formatNumber(locale);
  const hasRevenue = rows.some(({ revenue }) => revenue != null);
  const hasTarget = rows.some(({ target }) => target != null);
  const plot = rows.map((row) => ({
    ...row, variance: row.revenue != null && row.target != null ? row.revenue - row.target : null,
  }));
  const comparable = plot.filter((row) => row.variance != null);
  const variance = sum(comparable, (row) => row.variance);
  const periodsMet = comparable.filter((row) => row.variance !== null && row.variance >= 0).length;
  const targetVisible = visibility === "show";

  return (
    <ChartFrame
      title={title}
      description="See how recorded revenue compares with the target for each period."
      controls={<>{selector}<ChartSelect label="Target" value={visibility} items={[
        { value: "show", label: "Show" }, { value: "hide", label: "Hide" },
      ]} onChange={setVisibility} /></>}
      metrics={[
        ["Revenue", money(hasRevenue ? sum(rows, (row) => row.revenue) : null)],
        ["Target", money(hasTarget ? sum(rows, (row) => row.target) : null)],
        ["Variance", signed(comparable.length ? variance : null), variance < 0 ? "caution" : variance > 0 ? "positive" : undefined],
      ]}
      insight={comparable.length > 0 && <><strong>{count(periodsMet)} of {count(comparable.length)} comparable periods</strong> met or exceeded target. Variance uses periods with both values.</>}
      columns={["Period", "Revenue", "Target", "Variance"]}
      rows={plot.map(({ label, revenue, target, variance }) => [label, money(revenue), money(target), signed(variance)])}
      hasPlot={hasRevenue || (targetVisible && hasTarget)}
    >
      <CartesianPlot rows={plot} minTickGap={8} series={[
        { key: "revenue", name: "Revenue", fillOpacity: 0.42 },
        ...(targetVisible ? [{ key: "target", name: "Target", kind: "line" as const, color: "var(--lq-plot-text)", dash: "5 4" }] : []),
      ]} format={money} compact={compact} axisWidth={60}
        tooltipDetails={targetVisible ? [{ key: "variance", label: "Variance", format: signed }] : undefined} />
    </ChartFrame>
  );
}
