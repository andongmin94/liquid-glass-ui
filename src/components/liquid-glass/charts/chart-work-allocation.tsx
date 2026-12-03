"use client";

import { useState } from "react";
import { Cell, Pie, PieChart } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "./chart";
import { ChartFrame, formatNumber, palette, rate, sum, useChartData, type ChartRecipeProps } from "./chart-frame";

export type WorkAllocationPoint = { workstream: string; hours: number };
export type WorkAllocationProps = ChartRecipeProps<WorkAllocationPoint>;

const sample = [
  { label: "This sprint", data: [
    { workstream: "Product", hours: 64 }, { workstream: "Infrastructure", hours: 47 },
    { workstream: "Support", hours: 28 }, { workstream: "Research", hours: 36 },
  ] },
  { label: "Last sprint", data: [
    { workstream: "Product", hours: 47 }, { workstream: "Infrastructure", hours: 66 },
    { workstream: "Support", hours: 39 }, { workstream: "Research", hours: 28 },
  ] },
];

export function ChartWorkAllocation({ data, groups = sample, title = "Work allocation", locale = "en-US" }: WorkAllocationProps) {
  const { rows, selector } = useChartData(data, groups, "Period");
  const [selection, setSelection] = useState("");
  const hours = formatNumber(locale, { style: "unit", unit: "hour", unitDisplay: "short", maximumFractionDigits: 3 });
  const percent = formatNumber(locale, { style: "percent", maximumFractionDigits: 2 });
  const total = sum(rows, (row) => row.hours);
  const active = rows.find((row) => row.workstream === selection);
  const plot = rows.map(({ workstream, hours }) => ({ label: workstream, hours }));

  function select(workstream: string) {
    setSelection((current) => current === workstream ? "" : workstream);
  }

  return (
    <ChartFrame
      title={title}
      description="Inspect the hours assigned to a workstream while keeping its share of the whole visible."
      controls={selector}
      metrics={[
        ["Planned time", hours(total)],
        ["Selected workstream", active?.workstream ?? "All"],
        ["Selected share", percent(rate(active?.hours ?? total, total))],
      ]}
      columns={["Workstream", "Planned hours", "Share"]}
      rows={rows.map((row) => [row.workstream, hours(row.hours), percent(rate(row.hours, total))])}
      hasPlot={total > 0}
    >
      <ul className="lq-chart-legend" aria-label="Inspect a workstream">
        {rows.map(({ workstream }, index) => (
          <li key={workstream}>
            <button type="button" aria-pressed={active?.workstream === workstream} onClick={() => select(workstream)}>
              <i style={{ color: palette[index % palette.length] }} aria-hidden="true" />{workstream}
            </button>
          </li>
        ))}
      </ul>
      <ChartContainer>
        <PieChart accessibilityLayer>
          <Pie
            data={plot}
            dataKey="hours"
            nameKey="label"
            innerRadius="52%"
            outerRadius="80%"
            paddingAngle={2}
            stroke="var(--lq-plot-bg)"
            isAnimationActive={false}
            onClick={(_point, index) => select(plot[index].label)}
          >
            {plot.map(({ label }, index) => (
              <Cell key={label} fill={palette[index % palette.length]} fillOpacity={active && active.workstream !== label ? 0.42 : 1} />
            ))}
          </Pie>
          <ChartTooltip cursor={false} content={<ChartTooltipContent labelKey="label" formatter={(value) => [
            `${hours(value)} · ${percent(rate(value, total))}`, "Planned",
          ]} />} />
        </PieChart>
      </ChartContainer>
    </ChartFrame>
  );
}
