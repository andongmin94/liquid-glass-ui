"use client";

import { useState } from "react";
import { CartesianPlot, ChartFrame, ChartSelect, formatNumber, palette, rate, sum, useChartData, type ChartRecipeProps } from "./chart-frame";

export type InstallDiagnosticsPoint = { stage: string; durationMs: number };
export type InstallDiagnosticsProps = ChartRecipeProps<InstallDiagnosticsPoint>;

const sample = [
  { label: "Cold install", data: [
    { stage: "Resolve", durationMs: 120 }, { stage: "Download", durationMs: 840 },
    { stage: "Transform", durationMs: 210 }, { stage: "Write", durationMs: 90 },
  ] },
  { label: "Warm install", data: [
    { stage: "Resolve", durationMs: 80 }, { stage: "Cache lookup", durationMs: 55 },
    { stage: "Transform", durationMs: 130 }, { stage: "Write", durationMs: 70 },
  ] },
];
const options = [{ value: "millisecond", label: "Milliseconds" }, { value: "second", label: "Seconds" }] as const;

export function ChartInstallDiagnostics({ data, groups = sample, title = "Installation trace", locale = "en-US" }: InstallDiagnosticsProps) {
  const { rows, selector } = useChartData(data, groups, "Environment");
  const [unit, setUnit] = useState<(typeof options)[number]["value"]>("millisecond");
  const scale = unit === "second" ? 1000 : 1;
  const duration = formatNumber(locale, { style: "unit", unit, unitDisplay: "short", maximumFractionDigits: 3 });
  const percent = formatNumber(locale, { style: "percent", maximumFractionDigits: 2 });
  const total = sum(rows, (row) => row.durationMs);
  const longest = rows.reduce<InstallDiagnosticsPoint | undefined>((current, stage) => !current || stage.durationMs > current.durationMs ? stage : current, undefined);
  let elapsed = 0;
  const plot = rows.map(({ stage, durationMs }) => {
    const offset = elapsed;
    elapsed += durationMs;
    return { label: stage, offset: offset / scale, duration: durationMs / scale, elapsed: elapsed / scale };
  });

  return (
    <ChartFrame
      title={title}
      description="Read the stages in sequence. Each bar starts when the previous stage finishes."
      controls={<>{selector}<ChartSelect label="Duration unit" value={unit} items={options} onChange={setUnit} /></>}
      metrics={[
        ["Total duration", duration(total / scale)],
        ["Longest stage", longest?.stage ?? "—"],
        ["Longest duration", duration(longest ? longest.durationMs / scale : null)],
      ]}
      columns={["Stage", "Start", "Duration", "Elapsed", "Share"]}
      rows={plot.map((row, index) => [row.label, duration(row.offset), duration(row.duration), duration(row.elapsed), percent(rate(rows[index].durationMs, total))])}
    >
      <CartesianPlot rows={plot} horizontal axisWidth={92} series={[
        { key: "offset", name: "Start", stack: "trace", spacer: true },
        { key: "duration", name: "Stage duration", stack: "trace", color: palette[0] },
      ]} format={duration} />
    </ChartFrame>
  );
}
