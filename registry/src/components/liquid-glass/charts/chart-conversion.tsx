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
const scales = [
  { value: "detail", label: "Detailed" },
  { value: "full", label: "Full range" },
] as const;

export function ChartConversion({
  data,
  groups = [{ label: "Week", data: sample }],
  title = "Visit conversion",
  locale = "en-US",
}: ConversionProps) {
  const { rows, selector } = useChartData(data, groups, "Period");
  const [scale, setScale] = useState<(typeof scales)[number]["value"]>("detail");
  const percent = formatNumber(locale, { style: "percent", maximumFractionDigits: 2 });
  const whole = formatNumber(locale);
  // Preserve the timeline and any measured value when its counterpart is missing.
  const plot = rows.map((row) => {
    const visits = isCount(row.visits) ? row.visits : null;
    const converted =
      isCount(row.converted) && (visits === null || row.converted <= visits) ? row.converted : null;
    return { label: row.label, visits, converted, conversion: rate(converted, visits) };
  });
  const comparable = plot.filter(({ visits, converted }) => visits != null && converted != null);
  const visits = sum(comparable, (row) => row.visits);
  const converted = sum(comparable, (row) => row.converted);
  const average = rate(converted, visits);
  const maximum = plot.reduce((highest, row) => Math.max(highest, row.conversion ?? 0), 0);
  const rounded = Math.ceil((maximum + 0.02) * 20) / 20;
  const ceiling = Math.max(maximum, scale === "full" ? 1 : Math.min(1, Math.max(0.1, rounded)));
  const intervals = scale === "full" ? 4 : 5;

  return (
    <ChartFrame
      title={title}
      description="Converted visits divided by measured visits for each period."
      controls={
        <>
          {selector}
          <ChartSelect label="Vertical scale" value={scale} items={scales} onChange={setScale} />
        </>
      }
      metrics={[
        ["Conversion rate", percent(average)],
        ["Converted visits", whole(comparable.length ? converted : null)],
        ["Measured visits", whole(comparable.length ? visits : null)],
      ]}
      insight={
        <>
          <strong>
            Scale {percent(0)}–{percent(ceiling)}.
          </strong>{" "}
          Missing observations and periods with zero visits appear as gaps.
        </>
      }
      columns={["Period", "Visits", "Converted", "Conversion rate"]}
      rows={plot.map((row) => [
        row.label,
        whole(row.visits),
        whole(row.converted),
        percent(row.conversion),
      ])}
      hasPlot={plot.some((row) => row.conversion != null)}
    >
      <CartesianPlot
        rows={plot}
        series={[{ key: "conversion", name: "Conversion rate", kind: "line" }]}
        reference={
          average == null ? undefined : { value: average, label: `Overall · ${percent(average)}` }
        }
        domain={[0, ceiling]}
        ticks={Array.from({ length: intervals + 1 }, (_, index) => (ceiling * index) / intervals)}
        format={percent}
        tooltipDetails={[
          { key: "converted", label: "Converted", format: whole },
          { key: "visits", label: "Measured visits", format: whole },
        ]}
      />
    </ChartFrame>
  );
}
