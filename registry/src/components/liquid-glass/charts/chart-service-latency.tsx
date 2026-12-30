"use client";

import {
  CartesianPlot,
  ChartFrame,
  formatNumber,
  palette,
  useChartData,
  type ChartRecipeProps,
} from "./chart-frame";

export type ServiceLatencyPoint = { label: string; p50Ms: number; p95Ms: number };
export type ServiceLatencyProps = ChartRecipeProps<ServiceLatencyPoint> & { budgetMs?: number };

const sample = [
  {
    label: "Public API",
    data: [
      { label: "Mon", p50Ms: 80, p95Ms: 210 },
      { label: "Tue", p50Ms: 76, p95Ms: 195 },
      { label: "Wed", p50Ms: 95, p95Ms: 340 },
      { label: "Thu", p50Ms: 130, p95Ms: 470 },
      { label: "Fri", p50Ms: 100, p95Ms: 330 },
      { label: "Sat", p50Ms: 82, p95Ms: 240 },
      { label: "Sun", p50Ms: 79, p95Ms: 215 },
    ],
  },
  {
    label: "Asset API",
    data: [
      { label: "Mon", p50Ms: 45, p95Ms: 142 },
      { label: "Tue", p50Ms: 48, p95Ms: 160 },
      { label: "Wed", p50Ms: 61, p95Ms: 179 },
      { label: "Thu", p50Ms: 56, p95Ms: 190 },
      { label: "Fri", p50Ms: 87, p95Ms: 320 },
      { label: "Sat", p50Ms: 59, p95Ms: 163 },
      { label: "Sun", p50Ms: 45, p95Ms: 140 },
    ],
  },
];

export function ChartServiceLatency({
  data,
  groups = sample,
  title = "Service latency",
  locale = "en-US",
  budgetMs: limit = 300,
}: ServiceLatencyProps) {
  const { rows: supplied, selector } = useChartData(data, groups, "Service");
  const budgetMs = Number.isFinite(limit) && limit >= 0 ? limit : 300;
  const rows = supplied.filter(
    (row) =>
      Number.isFinite(row.p50Ms) &&
      row.p50Ms >= 0 &&
      Number.isFinite(row.p95Ms) &&
      row.p95Ms >= row.p50Ms,
  );
  const ms = formatNumber(locale, {
    style: "unit",
    unit: "millisecond",
    unitDisplay: "short",
    maximumFractionDigits: 20,
  });
  const signed = formatNumber(locale, {
    style: "unit",
    unit: "millisecond",
    unitDisplay: "short",
    signDisplay: "exceptZero",
    maximumSignificantDigits: 9,
  });
  const count = formatNumber(locale);
  const plot = rows.map((row) => ({ ...row, budgetDelta: row.p95Ms - budgetMs }));
  const breaches = plot.filter((row) => row.budgetDelta > 0);
  const breachLabels = new Intl.ListFormat(locale).format(
    breaches.slice(0, 3).map((row) => row.label),
  );
  const worst = rows.reduce<number | null>(
    (current, row) => Math.max(current ?? 0, row.p95Ms),
    null,
  );

  return (
    <ChartFrame
      title={title}
      description="Track the median and tail response times against the p95 service budget."
      controls={selector}
      metrics={[
        ["Worst p95", ms(worst), breaches.length ? "caution" : undefined],
        ["Budget", ms(budgetMs)],
        ["Periods over", `${count(breaches.length)} / ${count(rows.length)}`],
      ]}
      insight={
        breaches.length ? (
          <>
            <strong>Over budget:</strong> {breachLabels}
            {breaches.length > 3 ? ` and ${count(breaches.length - 3)} more.` : "."}
          </>
        ) : (
          "All measured periods were within budget."
        )
      }
      columns={["Period", "p50", "p95", "vs. budget"]}
      rows={plot.map(({ label, p50Ms, p95Ms, budgetDelta }) => [
        label,
        ms(p50Ms),
        ms(p95Ms),
        signed(budgetDelta),
      ])}
    >
      <CartesianPlot
        rows={plot}
        series={[
          { key: "p50Ms", name: "p50", kind: "line", color: palette[0] },
          { key: "p95Ms", name: "p95", kind: "line", color: palette[1], dash: "6 3" },
        ]}
        reference={{
          value: budgetMs,
          label: `Budget · ${ms(budgetMs)}`,
          color: "var(--lg-danger)",
        }}
        format={ms}
        axisWidth={64}
        tooltipDetails={[{ key: "budgetDelta", label: "p95 vs. budget", format: signed }]}
      />
    </ChartFrame>
  );
}
