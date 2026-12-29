"use client";

import { useState } from "react";
import { Cell, Pie, PieChart } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "./chart";
import {
  ChartFrame,
  formatNumber,
  palette,
  rate,
  sum,
  useChartData,
  type ChartRecipeProps,
} from "./chart-frame";

export type WorkAllocationPoint = { workstream: string; hours: number };
export type WorkAllocationProps = ChartRecipeProps<WorkAllocationPoint>;

const sample = [
  {
    label: "This sprint",
    data: [
      { workstream: "Product", hours: 64 },
      { workstream: "Infrastructure", hours: 47 },
      { workstream: "Support", hours: 28 },
      { workstream: "Research", hours: 36 },
    ],
  },
  {
    label: "Last sprint",
    data: [
      { workstream: "Product", hours: 47 },
      { workstream: "Infrastructure", hours: 66 },
      { workstream: "Support", hours: 39 },
      { workstream: "Research", hours: 28 },
    ],
  },
];

export function ChartWorkAllocation({
  data,
  groups = sample,
  title = "Work allocation",
  locale = "en-US",
}: WorkAllocationProps) {
  const { rows: supplied, selector } = useChartData(data, groups, "Period");
  const rows = supplied.filter(({ hours }) => Number.isFinite(hours) && hours >= 0);
  const [selection, setSelection] = useState("");
  const hours = formatNumber(locale, {
    style: "unit",
    unit: "hour",
    unitDisplay: "short",
    maximumFractionDigits: 3,
  });
  const exactHours = formatNumber(locale, {
    style: "unit",
    unit: "hour",
    unitDisplay: "short",
    maximumFractionDigits: 20,
  });
  const percent = formatNumber(locale, { style: "percent", maximumFractionDigits: 2 });
  const total = sum(rows, (row) => row.hours);
  const occurrences = new Map<string, number>();
  const plot = rows.map(({ workstream, hours }) => {
    const occurrence = occurrences.get(workstream) ?? 0;
    occurrences.set(workstream, occurrence + 1);
    return { key: `${occurrence}:${workstream}`, label: workstream, hours };
  });
  const active = plot.find((row) => row.key === selection);

  function select(key: string) {
    setSelection((current) => (current === key ? "" : key));
  }

  return (
    <ChartFrame
      title={title}
      description="Compare planned hours by workstream. Select a slice or a workstream to inspect it."
      controls={selector}
      insight={
        active ? (
          <>
            <strong>{active.label}</strong> accounts for {hours(active.hours)} of {hours(total)}{" "}
            planned.
          </>
        ) : (
          <>
            <strong>{hours(total)} planned</strong> across {formatNumber(locale)(rows.length)}{" "}
            workstreams.
          </>
        )
      }
      columns={["Workstream", "Planned hours", "Share"]}
      rows={plot.map((row) => [row.label, exactHours(row.hours), percent(rate(row.hours, total))])}
      hasPlot={total > 0}
    >
      <figure className="lq-chart-figure lq-chart-allocation">
        <div className="lq-chart-donut">
          <ChartContainer>
            <PieChart accessibilityLayer>
              <Pie
                data={plot}
                dataKey="hours"
                nameKey="label"
                innerRadius="62%"
                outerRadius="88%"
                paddingAngle={2}
                stroke="var(--lq-plot-bg)"
                isAnimationActive={false}
                onClick={(_point, index) => select(plot[index].key)}
              >
                {plot.map(({ key }, index) => (
                  <Cell
                    key={key}
                    fill={palette[index % palette.length]}
                    fillOpacity={active && active.key !== key ? 0.42 : 1}
                  />
                ))}
              </Pie>
              <ChartTooltip
                cursor={false}
                content={
                  <ChartTooltipContent
                    labelKey="label"
                    formatter={(value) => [
                      `${hours(value)} · ${percent(rate(value, total))}`,
                      "Planned",
                    ]}
                  />
                }
              />
            </PieChart>
          </ChartContainer>
          <div className="lq-chart-donut-center" aria-hidden="true">
            <strong>{hours(active?.hours ?? total)}</strong>
            <span>
              {active ? `${percent(rate(active.hours, total))} of total` : "Total planned"}
            </span>
          </div>
        </div>
        <ul className="lq-chart-legend lq-chart-allocation-list" aria-label="Inspect a workstream">
          {plot.map(({ key, label, hours }, index) => (
            <li key={key}>
              <button type="button" aria-pressed={active?.key === key} onClick={() => select(key)}>
                <i style={{ color: palette[index % palette.length] }} aria-hidden="true" />
                <span>{label}</span>
                <b>{percent(rate(hours, total))}</b>
              </button>
            </li>
          ))}
        </ul>
      </figure>
    </ChartFrame>
  );
}
