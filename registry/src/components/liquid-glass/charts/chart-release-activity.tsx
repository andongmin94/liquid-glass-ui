"use client";

import { useState } from "react";
import {
  CartesianPlot,
  ChartFrame,
  ChartSelect,
  formatNumber,
  palette,
  rate,
  sum,
  useChartData,
  type ChartRecipeProps,
} from "./chart-frame";

export type ReleaseActivityPoint = { release: string; installs: number; updates: number };
export type ReleaseActivityProps = ChartRecipeProps<ReleaseActivityPoint>;

const sample = [
  {
    label: "Latest releases",
    data: [
      { release: "1.6", installs: 148, updates: 62 },
      { release: "1.7", installs: 232, updates: 104 },
      { release: "1.8", installs: 196, updates: 88 },
      { release: "1.9", installs: 284, updates: 132 },
      { release: "1.10", installs: 341, updates: 176 },
      { release: "1.11", installs: 378, updates: 209 },
    ],
  },
  {
    label: "Early releases",
    data: [
      { release: "1.1", installs: 120, updates: 30 },
      { release: "1.2", installs: 160, updates: 64 },
      { release: "1.3", installs: 168, updates: 47 },
      { release: "1.4", installs: 186, updates: 72 },
      { release: "1.5", installs: 212, updates: 92 },
    ],
  },
];
const options = [
  { value: "count", label: "Event count" },
  { value: "share", label: "Event share" },
] as const;

export function ChartReleaseActivity({
  data,
  groups = sample,
  title = "Release activity",
  locale = "en-US",
}: ReleaseActivityProps) {
  const { rows: supplied, selector } = useChartData(data, groups, "Period");
  const rows = supplied.filter(
    (row) =>
      Number.isSafeInteger(row.installs) &&
      row.installs >= 0 &&
      Number.isSafeInteger(row.updates) &&
      row.updates >= 0,
  );
  const [view, setView] = useState<(typeof options)[number]["value"]>("count");
  const count = formatNumber(locale);
  const percent = formatNumber(locale, { style: "percent", maximumFractionDigits: 2 });
  const updates = sum(rows, (row) => row.updates);
  const installs = sum(rows, (row) => row.installs);
  const share = view === "share";
  const plot = rows.map(({ release, installs, updates }) => ({
    label: release,
    installs: share ? rate(installs, installs + updates) : installs,
    updates: share ? rate(updates, installs + updates) : updates,
    totalEvents: installs + updates,
    updateShare: rate(updates, installs + updates),
  }));
  const totals = [
    ["Total events", count(installs + updates)],
    ["New installs", count(installs)],
    ["Update share", percent(rate(updates, installs + updates))],
  ] as const;

  return (
    <ChartFrame
      title={title}
      description="New installs and updates for each release. Switch between activity volume and each event's share."
      controls={
        <>
          {selector}
          <ChartSelect label="View" value={view} items={options} onChange={setView} />
        </>
      }
      metrics={share ? [totals[2], totals[0], totals[1]] : totals}
      insight={
        share
          ? "Each release is normalized to 100% of its events. Exact counts are available below."
          : "The top of the stack is the total events for each release."
      }
      columns={["Release", "New installs", "Updates", "Update share"]}
      rows={rows.map(({ release, updates, installs }) => [
        release,
        count(installs),
        count(updates),
        percent(rate(updates, updates + installs)),
      ])}
      hasPlot={plot.some((row) => row.installs != null)}
    >
      <CartesianPlot
        rows={plot}
        series={[
          {
            key: "installs",
            name: "New installs",
            kind: "area",
            color: palette[0],
            stack: "events",
          },
          {
            key: "updates",
            name: "Updates",
            kind: "area",
            color: palette[1],
            stack: "events",
            dash: "6 3",
          },
        ]}
        domain={share ? [0, 1] : [0, "auto"]}
        format={share ? percent : count}
        tooltipDetails={
          share
            ? [{ key: "totalEvents", label: "Total events", format: count }]
            : [
                { key: "totalEvents", label: "Total events", format: count },
                { key: "updateShare", label: "Update share", format: percent },
              ]
        }
      />
    </ChartFrame>
  );
}
