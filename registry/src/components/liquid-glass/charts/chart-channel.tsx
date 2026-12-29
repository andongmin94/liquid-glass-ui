"use client";

import { useState } from "react";
import {
  CartesianPlot,
  ChartFrame,
  ChartSelect,
  formatNumber,
  isCount,
  rate,
  sum,
  useChartData,
  type ChartRecipeProps,
} from "./chart-frame";

export type ChannelPoint = { channel: string; visits: number; converted: number };
export type ChannelProps = ChartRecipeProps<ChannelPoint>;

const sample: readonly ChannelPoint[] = [
  { channel: "Organic search", visits: 9470, converted: 486 },
  { channel: "Direct", visits: 8011, converted: 420 },
  { channel: "Referral", visits: 6297, converted: 404 },
  { channel: "Newsletter", visits: 3320, converted: 245 },
];
const options = [
  { value: "visits", label: "Visits" },
  { value: "converted", label: "Converted visits" },
  { value: "conversion", label: "Conversion rate" },
] as const;

export function ChartChannel({
  data,
  groups = [{ label: "This month", data: sample }],
  title = "Acquisition mix",
  locale = "en-US",
}: ChannelProps) {
  const { rows: supplied, selector } = useChartData(data, groups, "Period");
  const rows = supplied.filter(
    ({ visits, converted }) => isCount(visits) && isCount(converted) && converted <= visits,
  );
  const [metric, setMetric] = useState<(typeof options)[number]["value"]>("visits");
  const count = formatNumber(locale);
  const percent = formatNumber(locale, { style: "percent", maximumFractionDigits: 2 });
  const plot = rows.map(({ channel, visits, converted }) => ({
    label: channel,
    visits,
    converted,
    conversion: rate(converted, visits),
  }));
  const visits = sum(rows, (row) => row.visits);
  const converted = sum(rows, (row) => row.converted);
  const ranked = [...plot].sort((first, second) => (second[metric] ?? -1) - (first[metric] ?? -1));
  const leader = ranked.find((row) => row[metric] != null);
  const selected = options.find((option) => option.value === metric)!;
  const display = metric === "conversion" ? percent : count;
  const metrics = {
    visits: ["Visits", count(visits)],
    converted: ["Converted visits", count(converted)],
    conversion: ["Conversion rate", percent(rate(converted, visits))],
  } as const;

  return (
    <ChartFrame
      title={title}
      description="Rank acquisition channels by traffic, converted visits, or conversion rate."
      controls={
        <>
          {selector}
          <ChartSelect label="Channel metric" value={metric} items={options} onChange={setMetric} />
        </>
      }
      metrics={[
        metrics[metric],
        ...options
          .filter((option) => option.value !== metric)
          .map((option) => metrics[option.value]),
      ]}
      insight={
        leader && (
          <>
            <strong>{leader.label}</strong> leads on {selected.label.toLowerCase()} with{" "}
            {display(leader[metric])}.
          </>
        )
      }
      columns={["Channel", "Visits", "Converted", "Conversion rate"]}
      rows={ranked.map((row) => [
        row.label,
        count(row.visits),
        count(row.converted),
        percent(row.conversion),
      ])}
      hasPlot={plot.some((row) => row[metric] != null)}
    >
      <CartesianPlot
        rows={ranked}
        horizontal
        axisWidth={92}
        series={[{ key: metric, name: selected.label }]}
        format={display}
        compact={metric === "conversion" ? percent : formatNumber(locale, { notation: "compact" })}
        tooltipDetails={options
          .filter((option) => option.value !== metric)
          .map(({ value, label }) => ({
            key: value,
            label,
            format: value === "conversion" ? percent : count,
          }))}
      />
    </ChartFrame>
  );
}
