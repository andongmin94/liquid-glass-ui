"use client";

import { CartesianPlot, ChartFrame, formatNumber, rate, sum, useChartData, type ChartRecipeProps } from "./chart-frame";

export type ConversionPoint = { label: string; visits: number | null; converted: number | null };
export type ConversionProps = ChartRecipeProps<ConversionPoint>;

const sample: readonly ConversionPoint[] = [
  { label: "Mon", visits: 445, converted: 37 },
  { label: "Tue", visits: 510, converted: 61 },
  { label: "Wed", visits: 470, converted: 56 },
  { label: "Thu", visits: 518, converted: 79 },
  { label: "Fri", visits: null, converted: null },
  { label: "Sat", visits: 340, converted: 67 },
  { label: "Sun", visits: 322, converted: 51 },
];

export function ChartConversion({ data, groups = [{ label: "Week", data: sample }], title = "Visit conversion", locale = "en-US" }: ConversionProps) {
  const { rows, selector } = useChartData(data, groups, "Period");
  const percent = formatNumber(locale, { style: "percent", maximumFractionDigits: 2 });
  const whole = formatNumber(locale);
  const plot = rows.map(({ label, visits, converted }) => ({ label, conversion: rate(converted, visits) }));
  const comparable = rows.filter(({ visits, converted }) => visits != null && converted != null);
  const visits = sum(comparable, (row) => row.visits);
  const converted = sum(comparable, (row) => row.converted);

  return (
    <ChartFrame
      title={title}
      description="Converted visits divided by all visits. Missing observations and zero visits leave a gap."
      controls={selector}
      metrics={[
        ["Conversion rate", percent(rate(converted, visits))],
        ["Converted visits", whole(comparable.length ? converted : null)],
        ["Measured visits", whole(comparable.length ? visits : null)],
      ]}
      columns={["Period", "Visits", "Converted", "Conversion rate"]}
      rows={rows.map((row) => [row.label, whole(row.visits), whole(row.converted), percent(rate(row.converted, row.visits))])}
      hasPlot={plot.some((row) => row.conversion != null)}
    >
      <CartesianPlot rows={plot} series={[{ key: "conversion", name: "Conversion rate", kind: "line" }]} domain={[0, 1]} format={percent} />
    </ChartFrame>
  );
}
