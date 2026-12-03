"use client";

import { CartesianPlot, ChartFrame, formatNumber, rate, useChartData, type ChartRecipeProps } from "./chart-frame";

export type SignupConversionPoint = { stage: string; people: number };
export type SignupConversionProps = ChartRecipeProps<SignupConversionPoint>;

const sample = [
  { label: "November", data: [
    { stage: "Visited", people: 820 },
    { stage: "Started", people: 601 },
    { stage: "Verified", people: 416 },
    { stage: "Activated", people: 289 },
  ] },
  { label: "October", data: [
    { stage: "Visited", people: 765 },
    { stage: "Started", people: 572 },
    { stage: "Verified", people: 412 },
    { stage: "Activated", people: 204 },
  ] },
];

export function ChartSignupConversion({ data, groups = sample, title = "Signup conversion", locale = "en-US" }: SignupConversionProps) {
  const { rows, selector } = useChartData(data, groups, "Cohort");
  const count = formatNumber(locale);
  const percent = formatNumber(locale, { style: "percent", maximumFractionDigits: 2 });
  const first = rows[0]?.people;
  const last = rows.at(-1)?.people;

  return (
    <ChartFrame
      title={title}
      description="Follow a signup cohort through each stage. Loss compares each stage with the preceding one."
      controls={selector}
      metrics={[["Entered", count(first)], ["Completed", count(last)], ["Overall conversion", percent(rate(last ?? null, first ?? null))]]}
      columns={["Stage", "People", "Stage loss", "From prior stage", "Of cohort"]}
      rows={rows.map(({ stage, people }, index) => {
        const before = rows[index - 1]?.people;
        return [
          stage, count(people), count(before == null ? null : before - people),
          percent(rate(people, before ?? null)), percent(rate(people, first ?? null)),
        ];
      })}
    >
      <CartesianPlot
        rows={rows.map(({ stage, people }) => ({ label: stage, people }))}
        horizontal axisWidth={104} series={[{ key: "people", name: "People" }]}
        format={count} compact={formatNumber(locale, { notation: "compact" })}
      />
    </ChartFrame>
  );
}
