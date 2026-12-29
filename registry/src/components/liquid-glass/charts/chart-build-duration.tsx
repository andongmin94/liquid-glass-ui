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

export type BuildDurationPoint = { label: string; coldSeconds: number; cachedSeconds: number };
export type BuildDurationProps = ChartRecipeProps<BuildDurationPoint> & { budgetSeconds?: number };

const sample: readonly BuildDurationPoint[] = [
  { label: "B1", coldSeconds: 210, cachedSeconds: 108 },
  { label: "B2", coldSeconds: 195, cachedSeconds: 102 },
  { label: "B3", coldSeconds: 238, cachedSeconds: 114 },
  { label: "B4", coldSeconds: 226, cachedSeconds: 109 },
  { label: "B5", coldSeconds: 204, cachedSeconds: 96 },
  { label: "B6", coldSeconds: 188, cachedSeconds: 93 },
];
const options = [
  { value: "both", label: "Both builds" },
  { value: "cold", label: "Cold only" },
  { value: "cached", label: "Cached only" },
] as const;

export function ChartBuildDuration({
  data,
  groups = [{ label: "Recent builds", data: sample }],
  title = "Build duration",
  locale = "en-US",
  budgetSeconds: requestedBudget = 220,
}: BuildDurationProps) {
  const { rows: supplied, selector } = useChartData(data, groups, "Period");
  const rows = supplied.filter(
    (row) =>
      Number.isFinite(row.coldSeconds) &&
      row.coldSeconds >= 0 &&
      Number.isFinite(row.cachedSeconds) &&
      row.cachedSeconds >= 0,
  );
  const budgetSeconds =
    Number.isFinite(requestedBudget) && requestedBudget >= 0 ? requestedBudget : 220;
  const [series, setSeries] = useState<(typeof options)[number]["value"]>("both");
  const seconds = formatNumber(locale, {
    style: "unit",
    unit: "second",
    unitDisplay: "short",
    maximumFractionDigits: 6,
  });
  const count = formatNumber(locale);
  const plot = rows.map((row) => ({ ...row, saved: row.coldSeconds - row.cachedSeconds }));
  const saved = sum(plot, (row) => row.saved);
  const exceeded = rows.filter((row) => row.coldSeconds > budgetSeconds).length;
  const coldMean = rows.length ? sum(rows, (row) => row.coldSeconds) / rows.length : null;
  const cachedMean = rows.length ? sum(rows, (row) => row.cachedSeconds) / rows.length : null;

  return (
    <ChartFrame
      title={title}
      description="Compare paired cold and cached builds against the cold-run budget."
      controls={
        <>
          {selector}
          <ChartSelect label="Visible series" value={series} items={options} onChange={setSeries} />
        </>
      }
      metrics={[
        [
          "Mean time saved",
          seconds(rows.length ? saved / rows.length : null),
          saved < 0 ? "caution" : "positive",
        ],
        ["Total time saved", seconds(rows.length ? saved : null)],
        [
          "Over budget",
          `${count(exceeded)} / ${count(rows.length)}`,
          exceeded ? "caution" : undefined,
        ],
      ]}
      insight={
        <>
          <strong>
            Mean cold {seconds(coldMean)} · cached {seconds(cachedMean)}.
          </strong>{" "}
          Savings and budget counts use all paired runs.
        </>
      }
      columns={["Build", "Cold", "Cached", "Time saved"]}
      rows={plot.map((row) => [
        row.label,
        seconds(row.coldSeconds),
        seconds(row.cachedSeconds),
        seconds(row.saved),
      ])}
    >
      <CartesianPlot
        rows={plot}
        series={[
          ...(series !== "cached"
            ? [{ key: "coldSeconds", name: "Cold build", kind: "line" as const, color: palette[0] }]
            : []),
          ...(series !== "cold"
            ? [
                {
                  key: "cachedSeconds",
                  name: "Cached build",
                  kind: "line" as const,
                  color: palette[1],
                  dash: "6 3",
                },
              ]
            : []),
        ]}
        reference={{
          value: budgetSeconds,
          label: `Budget · ${seconds(budgetSeconds)}`,
          color: "var(--lg-danger)",
        }}
        format={seconds}
        tooltipDetails={
          series === "both" ? [{ key: "saved", label: "Time saved", format: seconds }] : undefined
        }
      />
    </ChartFrame>
  );
}
