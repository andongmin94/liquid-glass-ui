"use client";

import { useState } from "react";
import {
  CartesianPlot,
  ChartFrame,
  ChartSelect,
  formatNumber,
  palette,
  sum,
  useChartData,
  type ChartRecipeProps,
} from "./chart-frame";

export type DeliveryCapacityPoint = { period: string; planned: number; delivered: number };
export type DeliveryCapacityProps = ChartRecipeProps<DeliveryCapacityPoint>;

const sample = [
  {
    label: "Platform",
    data: [
      { period: "S1", planned: 32, delivered: 28 },
      { period: "S2", planned: 36, delivered: 39 },
      { period: "S3", planned: 34, delivered: 31 },
      { period: "S4", planned: 38, delivered: 42 },
    ],
  },
  {
    label: "Product",
    data: [
      { period: "S1", planned: 21, delivered: 25 },
      { period: "S2", planned: 27, delivered: 22 },
      { period: "S3", planned: 33, delivered: 36 },
      { period: "S4", planned: 38, delivered: 39 },
    ],
  },
];
const options = [
  { value: "compare", label: "Planned vs. delivered" },
  { value: "variance", label: "Signed variance" },
] as const;

export function ChartDeliveryCapacity({
  data,
  groups = sample,
  title = "Delivery capacity",
  locale = "en-US",
}: DeliveryCapacityProps) {
  const { rows: supplied, selector } = useChartData(data, groups, "Team");
  const rows = supplied.filter(
    ({ planned, delivered }) =>
      Number.isFinite(planned) && planned >= 0 && Number.isFinite(delivered) && delivered >= 0,
  );
  const [view, setView] = useState<(typeof options)[number]["value"]>("compare");
  const maximumFractionDigits = 6;
  const count = formatNumber(locale, { maximumFractionDigits });
  const signed = formatNumber(locale, { maximumFractionDigits, signDisplay: "exceptZero" });
  const planned = sum(rows, (row) => row.planned);
  const delivered = sum(rows, (row) => row.delivered);
  const net = Number((delivered - planned).toFixed(maximumFractionDigits));
  const plot = rows.map(({ period, planned, delivered }) => ({
    label: period,
    planned,
    delivered,
    variance: delivered - planned,
  }));
  const variance = view === "variance";
  const ceiling = plot.reduce((value, row) => Math.max(value, Math.abs(row.variance)), 1);
  const behind = plot.filter((row) => row.variance < 0).length;
  const ahead = plot.filter((row) => row.variance > 0).length;
  const totals = [
    ["Delivered", count(delivered)],
    ["Planned", count(planned)],
    ["Net variance", signed(net), net < 0 ? "caution" : net > 0 ? "positive" : undefined],
  ] as const;

  return (
    <ChartFrame
      title={title}
      description="Compare planned and delivered items by period or inspect the difference from plan."
      controls={
        <>
          {selector}
          <ChartSelect label="View" value={view} items={options} onChange={setView} />
        </>
      }
      metrics={variance ? [totals[2], totals[0], totals[1]] : totals}
      insight={
        <>
          <strong>
            {count(ahead)} above · {count(behind)} below plan.
          </strong>{" "}
          Variance is delivered minus planned.
        </>
      }
      columns={["Period", "Planned", "Delivered", "Variance"]}
      rows={plot.map(({ label, planned, delivered, variance }) => [
        label,
        count(planned),
        count(delivered),
        signed(variance),
      ])}
    >
      <CartesianPlot
        rows={plot}
        series={
          variance
            ? [
                {
                  key: "variance",
                  name: "Variance",
                  color: palette[0],
                  colorFor: (row) => (Number(row.variance) < 0 ? palette[3] : palette[0]),
                },
              ]
            : [
                { key: "planned", name: "Planned", color: palette[1] },
                { key: "delivered", name: "Delivered", color: palette[0] },
              ]
        }
        reference={variance ? { value: 0, color: "var(--lq-plot-text)" } : undefined}
        legend={
          variance
            ? [
                { name: "Above plan", color: palette[0] },
                { name: "Below plan", color: palette[3] },
              ]
            : undefined
        }
        domain={variance ? [-ceiling, ceiling] : [0, "auto"]}
        format={variance ? signed : count}
        tooltipDetails={
          variance
            ? [
                { key: "planned", label: "Planned", format: count },
                { key: "delivered", label: "Delivered", format: count },
              ]
            : [{ key: "variance", label: "Variance", format: signed }]
        }
      />
    </ChartFrame>
  );
}
