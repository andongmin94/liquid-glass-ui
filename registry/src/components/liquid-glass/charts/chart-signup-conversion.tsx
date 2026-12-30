"use client";

import {
  CartesianPlot,
  ChartFrame,
  formatNumber,
  isCount,
  palette,
  rate,
  useChartData,
  type ChartRecipeProps,
} from "./chart-frame";

export type SignupConversionPoint = { stage: string; people: number };
export type SignupConversionProps = ChartRecipeProps<SignupConversionPoint>;

const sample = [
  {
    label: "November",
    data: [
      { stage: "Visited", people: 820 },
      { stage: "Started", people: 601 },
      { stage: "Verified", people: 416 },
      { stage: "Activated", people: 289 },
    ],
  },
  {
    label: "October",
    data: [
      { stage: "Visited", people: 765 },
      { stage: "Started", people: 572 },
      { stage: "Verified", people: 412 },
      { stage: "Activated", people: 204 },
    ],
  },
];

export function ChartSignupConversion({
  data,
  groups = sample,
  title = "Signup conversion",
  locale = "en-US",
}: SignupConversionProps) {
  const { rows, selector } = useChartData(data, groups, "Cohort");
  // Omitting a stage would compare the wrong steps or change the conversion endpoint.
  const invalidCount = rows.some(({ people }) => !isCount(people));
  if (
    invalidCount ||
    rows.some(({ people }, index) => index > 0 && people > rows[index - 1].people)
  ) {
    return (
      <section data-lq="" className="lq-chart">
        <h3>{title}</h3>
        {selector}
        <p role="status">
          {invalidCount
            ? "Each stage needs a non-negative whole number of people."
            : "Stage counts cannot increase within a single cohort."}
        </p>
      </section>
    );
  }
  const count = formatNumber(locale);
  const percent = formatNumber(locale, { style: "percent", maximumFractionDigits: 2 });
  const first = rows[0]?.people;
  const last = rows.at(-1)?.people;
  const plot = rows.map(({ stage, people }, index) => {
    const previous = rows[index - 1]?.people;
    return {
      label: stage,
      people,
      loss: previous == null ? null : previous - people,
      fromPrevious: rate(people, previous),
      ofCohort: rate(people, first),
    };
  });
  const biggestLoss = plot.reduce<(typeof plot)[number] | undefined>(
    (largest, row) => ((row.loss ?? 0) > (largest?.loss ?? 0) ? row : largest),
    undefined,
  );

  return (
    <ChartFrame
      title={title}
      description="Follow a signup cohort from the first visit to activation."
      controls={selector}
      metrics={[
        ["Overall conversion", percent(rate(last, first))],
        ["Entered", count(first)],
        ["Completed", count(last)],
      ]}
      insight={
        biggestLoss && (
          <>
            <strong>{biggestLoss.label}</strong> had the largest loss, with{" "}
            {count(biggestLoss.loss)} fewer people than the preceding stage.
          </>
        )
      }
      columns={["Stage", "People", "Stage loss", "From prior stage", "Of cohort"]}
      rows={plot.map((row) => [
        row.label,
        count(row.people),
        count(row.loss),
        percent(row.fromPrevious),
        percent(row.ofCohort),
      ])}
    >
      <CartesianPlot
        rows={plot}
        horizontal
        axisWidth={90}
        series={[
          {
            key: "people",
            name: "People",
            colorFor: (row) => (row === biggestLoss ? palette[3] : palette[0]),
          },
        ]}
        legend={[
          { name: "People remaining", color: palette[0] },
          ...(biggestLoss ? [{ name: "Largest loss", color: palette[3] }] : []),
        ]}
        tooltipDetails={[
          { key: "loss", label: "Lost at stage", format: count },
          { key: "ofCohort", label: "Of cohort", format: percent },
        ]}
        format={count}
        compact={formatNumber(locale, { notation: "compact" })}
      />
    </ChartFrame>
  );
}
