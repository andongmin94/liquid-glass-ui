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

export type InstallDiagnosticsPoint = { stage: string; durationMs: number };
export type InstallDiagnosticsProps = ChartRecipeProps<InstallDiagnosticsPoint>;

const sample = [
  {
    label: "Cold install",
    data: [
      { stage: "Resolve", durationMs: 120 },
      { stage: "Download", durationMs: 840 },
      { stage: "Transform", durationMs: 210 },
      { stage: "Write", durationMs: 90 },
    ],
  },
  {
    label: "Warm install",
    data: [
      { stage: "Resolve", durationMs: 80 },
      { stage: "Cache lookup", durationMs: 55 },
      { stage: "Transform", durationMs: 130 },
      { stage: "Write", durationMs: 70 },
    ],
  },
];
const options = [
  { value: "millisecond", label: "Milliseconds" },
  { value: "second", label: "Seconds" },
] as const;

export function ChartInstallDiagnostics({
  data,
  groups = sample,
  title = "Installation trace",
  locale = "en-US",
}: InstallDiagnosticsProps) {
  const { rows: supplied, selector } = useChartData(data, groups, "Environment");
  const rows = supplied.filter((row) => Number.isFinite(row.durationMs) && row.durationMs >= 0);
  const [unit, setUnit] = useState<(typeof options)[number]["value"]>("millisecond");
  const scale = unit === "second" ? 1000 : 1;
  const symbol = unit === "second" ? "s" : "ms";
  const value = formatNumber(locale, { maximumFractionDigits: 6 });
  const duration = formatNumber(locale, {
    style: "unit",
    unit,
    unitDisplay: "short",
    maximumFractionDigits: 6,
  });
  const percent = formatNumber(locale, { style: "percent", maximumFractionDigits: 2 });
  const total = sum(rows, (row) => row.durationMs);
  const longest = rows.reduce<InstallDiagnosticsPoint | undefined>(
    (current, stage) => (!current || stage.durationMs > current.durationMs ? stage : current),
    undefined,
  );
  const plot = [];
  let elapsed = 0;
  for (const { stage, durationMs } of rows) {
    const offset = elapsed;
    elapsed += durationMs;
    plot.push({
      label: stage,
      offset: offset / scale,
      duration: durationMs / scale,
      elapsed: elapsed / scale,
      share: rate(durationMs, total),
    });
  }

  return (
    <ChartFrame
      title={title}
      description="Read the stages in sequence. Each bar starts when the previous stage finishes."
      controls={
        <>
          {selector}
          <ChartSelect label="Duration unit" value={unit} items={options} onChange={setUnit} />
        </>
      }
      metrics={[
        ["Total duration", duration(total / scale)],
        ["Longest stage", longest?.stage ?? "—"],
        ["Trace share", percent(rate(longest?.durationMs, total))],
      ]}
      insight={
        longest && (
          <>
            <strong>{longest.stage}</strong> took {duration(longest.durationMs / scale)} of the{" "}
            {duration(total / scale)} trace.
          </>
        )
      }
      columns={["Stage", `Start (${symbol})`, `Duration (${symbol})`, `End (${symbol})`, "Share"]}
      rows={plot.map((row) => [
        row.label,
        value(row.offset),
        value(row.duration),
        value(row.elapsed),
        percent(row.share),
      ])}
    >
      <CartesianPlot
        rows={plot}
        horizontal
        axisWidth={92}
        series={[
          { key: "offset", name: "Start", stack: "trace", spacer: true },
          {
            key: "duration",
            name: "Stage duration",
            stack: "trace",
            color: palette[0],
            colorFor: (row) =>
              row.duration === (longest?.durationMs ?? -1) / scale ? palette[3] : palette[0],
          },
        ]}
        format={duration}
        legend={[
          { name: "Stage duration", color: palette[0] },
          { name: "Longest stage", color: palette[3] },
        ]}
        tooltipDetails={[
          { key: "offset", label: "Start", format: duration },
          { key: "share", label: "Trace share", format: percent },
        ]}
      />
    </ChartFrame>
  );
}
