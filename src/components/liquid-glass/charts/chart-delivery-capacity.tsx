"use client";

import { useState } from "react";
import { CartesianPlot, ChartFrame, ChartSelect, formatNumber, palette, sum, useChartData, type ChartRecipeProps } from "./chart-frame";

export type DeliveryCapacityPoint = { period: string; planned: number; delivered: number };
export type DeliveryCapacityProps = ChartRecipeProps<DeliveryCapacityPoint>;

const sample = [
  { label: "Platform", data: [
    { period: "S1", planned: 32, delivered: 28 }, { period: "S2", planned: 36, delivered: 39 },
    { period: "S3", planned: 34, delivered: 31 }, { period: "S4", planned: 38, delivered: 42 },
  ] },
  { label: "Product", data: [
    { period: "S1", planned: 21, delivered: 25 }, { period: "S2", planned: 27, delivered: 22 },
    { period: "S3", planned: 33, delivered: 36 }, { period: "S4", planned: 38, delivered: 39 },
  ] },
];
const options = [{ value: "compare", label: "Planned vs. delivered" }, { value: "variance", label: "Signed variance" }] as const;

export function ChartDeliveryCapacity({ data, groups = sample, title = "Delivery capacity", locale = "en-US" }: DeliveryCapacityProps) {
  const { rows, selector } = useChartData(data, groups, "Team");
  const [view, setView] = useState<(typeof options)[number]["value"]>("compare");
  const count = formatNumber(locale);
  const signed = formatNumber(locale, { signDisplay: "exceptZero" });
  const planned = sum(rows, (row) => row.planned);
  const delivered = sum(rows, (row) => row.delivered);
  const plot = rows.map(({ period, planned, delivered }) => ({ label: period, planned, delivered, variance: delivered - planned }));
  const variance = view === "variance";
  const ceiling = plot.reduce((value, row) => Math.max(value, Math.abs(row.variance)), 1);

  return (
    <ChartFrame
      title={title}
      description="Compare planned and delivered items. Variance is delivered minus planned, shown around zero."
      controls={<>{selector}<ChartSelect label="View" value={view} items={options} onChange={setView} /></>}
      metrics={[["Planned", count(planned)], ["Delivered", count(delivered)], ["Net variance", signed(delivered - planned)]]}
      columns={["Period", "Planned", "Delivered", "Variance"]}
      rows={plot.map(({ label, planned, delivered, variance }) => [label, count(planned), count(delivered), signed(variance)])}
    >
      <CartesianPlot rows={plot} series={variance ? [
        { key: "variance", name: "Variance", color: palette[0], colorByValue: true },
      ] : [
        { key: "planned", name: "Planned", color: palette[1] },
        { key: "delivered", name: "Delivered", color: palette[0] },
      ]}
      reference={variance ? { value: 0 } : undefined}
      domain={variance ? [-ceiling, ceiling] : [0, "auto"]}
      format={variance ? signed : count} />
    </ChartFrame>
  );
}
