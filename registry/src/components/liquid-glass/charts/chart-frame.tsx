"use client";

import { useId, useState, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from "react";
import {
  Area,
  Bar,
  CartesianGrid,
  Cell,
  ComposedChart,
  Line,
  ReferenceLine,
  Text,
  XAxis,
  YAxis,
} from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartTooltipDetail,
} from "./chart";

export type ChartGroup<T> = { label: string; data: readonly T[] };
export type ChartRecipeProps<T> = {
  data?: readonly T[];
  title?: string;
  locale?: string;
  /** Options available in the recipe's data selector when data is omitted. */
  groups?: readonly ChartGroup<T>[];
};

export const palette = [
  "var(--lq-plot-first)",
  "var(--lq-plot-second)",
  "var(--lq-plot-third)",
  "var(--lq-plot-fourth)",
  "var(--lq-plot-fifth)",
  "var(--lq-plot-sixth)",
] as const;
export const axisText = { fill: "var(--lq-plot-muted)", fontSize: 12 };
export const gridStroke = "var(--lq-plot-line)";
export const budgetStroke = "var(--lq-plot-muted)";

export function formatNumber(locale: string, options?: Intl.NumberFormatOptions) {
  const number = new Intl.NumberFormat(locale, options);
  return (value: number | null | undefined) => (value == null ? "—" : number.format(value));
}

// Sum the amounts each period displays and exports, including zero- and three-decimal currencies.
export function currencyUnits(currency: string) {
  const { maximumFractionDigits } = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
  }).resolvedOptions();
  const scale = 10 ** (maximumFractionDigits ?? 0);
  const decimal = new Intl.NumberFormat("en-US", { useGrouping: false, maximumFractionDigits })
    .format;
  const toMinorUnits = (amount: number) => Math.round(Number(decimal(amount)) * scale);
  return { scale, decimal, toMinorUnits };
}

export function isCount(value: number | null): value is number {
  return value !== null && Number.isSafeInteger(value) && value >= 0;
}

export function rate(part: number | null | undefined, whole: number | null | undefined) {
  return part != null && whole ? part / whole : null;
}

export function sum<T>(data: readonly T[], get: (item: T) => number | null) {
  return data.reduce((total, item) => total + (get(item) ?? 0), 0);
}

export function ChartSelect<T extends string>({
  label,
  value,
  items,
  onChange,
}: {
  label: string;
  value: T;
  items: readonly { value: T; label: string }[];
  onChange: (value: T) => void;
}) {
  return (
    <label>
      {label}
      <select
        value={value}
        onChange={(event) => {
          const selected = items.find((item) => item.value === event.target.value);
          if (selected) onChange(selected.value);
        }}
      >
        {items.map((item) => (
          <option key={item.value} value={item.value}>
            {item.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export function useChartData<T>(
  data: readonly T[] | undefined,
  groups: readonly ChartGroup<T>[],
  label: string,
) {
  const [choice, setChoice] = useState<{ index: number; label: string }>();
  // Keep the chosen period when refreshed data arrives in a different order.
  let selected = choice?.index ?? 0;
  if (choice && groups[selected]?.label !== choice.label) {
    selected = groups.findIndex((group) => group.label === choice.label);
    if (selected < 0) {
      setChoice(undefined);
      selected = 0;
    }
  }
  const rows = data ?? groups[selected]?.data ?? [];
  const selector = data === undefined && groups.length > 1 && (
    <ChartSelect
      label={label}
      value={String(selected)}
      items={groups.map((group, index) => ({ value: String(index), label: group.label }))}
      onChange={(value) => setChoice({ index: Number(value), label: groups[Number(value)].label })}
    />
  );
  return { rows, selector };
}

export function ChartFrame({
  title,
  description,
  controls,
  metrics,
  insight,
  columns,
  rows,
  children,
  hasPlot = rows.length > 0,
}: {
  title: string;
  description: string;
  controls?: ReactNode;
  metrics?: readonly (readonly [string, ReactNode, ("positive" | "caution")?])[];
  insight?: ReactNode;
  columns: readonly string[];
  rows: readonly (readonly ReactNode[])[];
  children: ReactNode;
  hasPlot?: boolean;
}) {
  const id = useId();
  return (
    <section data-lq="" className="lq-chart" aria-labelledby={id}>
      <header className="lq-chart-header">
        <div>
          <h3 id={id}>{title}</h3>
          <p>{description}</p>
        </div>
        {controls && <div className="lq-chart-controls">{controls}</div>}
      </header>
      {metrics && (
        <ul className="lq-chart-metrics" aria-label="Summary" aria-live="polite">
          {metrics.map(([label, value, tone]) => (
            <li key={label} data-tone={tone}>
              <span>{label}</span>
              <strong>{value}</strong>
            </li>
          ))}
        </ul>
      )}
      {hasPlot ? (
        children
      ) : (
        <p className="lq-chart-empty" role="status">
          No observations to plot.
        </p>
      )}
      {hasPlot && insight && (
        <p className="lq-chart-insight" aria-live="polite">
          {insight}
        </p>
      )}
      {rows.length > 0 && (
        <details className="lq-chart-data">
          <summary>View exact data</summary>
          <div className="lq-chart-table" role="region" aria-label={`${title} data`} tabIndex={0}>
            <table aria-labelledby={id}>
              <thead>
                <tr>
                  {columns.map((column) => (
                    <th key={column} scope="col">
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map(([label, ...values], index) => (
                  <tr key={index}>
                    <th scope="row">{label}</th>
                    {values.map((value, column) => (
                      <td key={column}>{value}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      )}
    </section>
  );
}

export type ChartRow = { label: string } & Record<string, string | number | null>;
type Series = {
  key: string;
  name: string;
  color?: string;
  kind?: "bar" | "line" | "area";
  dash?: string;
  stack?: string;
  colorFor?: (row: ChartRow) => string;
  fillOpacity?: number;
  spacer?: boolean;
};
type Reference = { value: number; label?: string; color?: string };
type LegendItem = { name: string; color: string; indicator?: "dot" | "line" | "dashed" };

const graphemes = new Intl.Segmenter();
function shorten(value: string, limit: number) {
  if (value.length <= limit) return value;
  const parts = Array.from(graphemes.segment(value), (part) => part.segment);
  return parts.length > limit ? `${parts.slice(0, limit - 1).join("")}…` : value;
}

const chartRowKeys = new WeakSet<KeyboardEvent>();

function navigateChartRows(event: ReactKeyboardEvent<HTMLDivElement>) {
  const { key, target, nativeEvent } = event;
  if (
    chartRowKeys.has(nativeEvent) ||
    nativeEvent.isComposing ||
    event.defaultPrevented ||
    event.altKey ||
    event.ctrlKey ||
    event.metaKey
  )
    return;
  if (!(target instanceof Element && target.matches("svg.recharts-surface"))) return;
  if (key !== "ArrowDown" && key !== "ArrowUp" && key !== "ArrowLeft" && key !== "ArrowRight")
    return;

  // Recharts advances to the next row with Left in its vertical layout.
  // Keep its tooltip and screen reader behavior while matching the chart's visual direction.
  const rechartsKey = key === "ArrowDown" || key === "ArrowRight" ? "ArrowLeft" : "ArrowRight";
  const forwarded = new KeyboardEvent("keydown", {
    key: rechartsKey,
    bubbles: true,
    cancelable: true,
  });
  chartRowKeys.add(forwarded);
  event.preventDefault();
  event.stopPropagation();
  target.dispatchEvent(forwarded);
}

export function CartesianPlot({
  rows,
  series,
  reference,
  domain = [0, "auto"],
  horizontal,
  format,
  compact = format,
  axisWidth = 56,
  labelLimit = 12,
  minTickGap = 18,
  ticks,
  tooltipDetails,
  legend,
}: {
  rows: ChartRow[];
  series: readonly Series[];
  reference?: Reference;
  domain?: [number | "auto" | "dataMin", number | "auto" | "dataMax"];
  horizontal?: boolean;
  format: (value: number) => string;
  compact?: (value: number) => string;
  axisWidth?: number;
  labelLimit?: number;
  minTickGap?: number;
  ticks?: number[];
  tooltipDetails?: readonly ChartTooltipDetail[];
  legend?: readonly LegendItem[];
}) {
  const numericTicks = { type: "number" as const, domain, ticks, tickFormatter: compact };
  const categoryTicks = {
    type: "category" as const,
    dataKey: "label",
    minTickGap,
    tickFormatter: (value: string) => shorten(value, labelLimit),
  };
  const axes = { tick: axisText, tickLine: false, axisLine: false };
  const legendItems: readonly LegendItem[] =
    legend ??
    series
      .filter((entry) => !entry.spacer)
      .map((entry, index) => ({
        name: entry.name,
        color: entry.color ?? palette[index % palette.length],
        indicator: entry.dash ? "dashed" : entry.kind === "line" ? "line" : "dot",
      }));
  return (
    <figure className="lq-chart-figure">
      <ul className="lq-chart-legend" aria-label="Series">
        {legendItems.map((entry) => (
          <li key={entry.name}>
            <i style={{ color: entry.color }} aria-hidden="true" data-indicator={entry.indicator} />
            {entry.name}
          </li>
        ))}
        {reference?.label && (
          <li>
            <i
              style={{ color: reference.color ?? budgetStroke }}
              aria-hidden="true"
              data-indicator="dashed"
            />
            {reference.label}
          </li>
        )}
      </ul>
      <ChartContainer onKeyDownCapture={horizontal ? navigateChartRows : undefined}>
        <ComposedChart
          data={rows}
          layout={horizontal ? "vertical" : "horizontal"}
          margin={{ top: 8, right: 12, bottom: 4, left: 0 }}
          accessibilityLayer
          desc={horizontal ? "Use the Up and Down arrow keys to move between rows." : undefined}
        >
          <CartesianGrid
            horizontal={!horizontal}
            vertical={Boolean(horizontal)}
            stroke={gridStroke}
            strokeDasharray="3 4"
          />
          <XAxis {...axes} {...(horizontal ? numericTicks : categoryTicks)} />
          <YAxis
            {...axes}
            {...(horizontal ? categoryTicks : numericTicks)}
            width={axisWidth}
            tick={
              horizontal
                ? ({ x, y, payload, className }) => (
                    <Text
                      {...axisText}
                      x={x}
                      y={y}
                      className={className}
                      textAnchor="end"
                      verticalAnchor="middle"
                      width={axisWidth - 12}
                      maxLines={1}
                      breakAll
                    >
                      {payload.value}
                    </Text>
                  )
                : axisText
            }
          />
          <ChartTooltip
            filterNull={false}
            content={
              <ChartTooltipContent
                details={tooltipDetails}
                formatter={(value) => (value == null ? "—" : format(value))}
              />
            }
          />
          {series.map((entry, index) => {
            const color = entry.color ?? palette[index % palette.length];
            if (entry.kind === "line") {
              return (
                <Line
                  key={entry.key}
                  dataKey={entry.key}
                  name={entry.name}
                  type="linear"
                  stroke={color}
                  strokeWidth={2.5}
                  strokeDasharray={entry.dash}
                  dot={{ r: 2.5, fill: color }}
                  activeDot={{ r: 4 }}
                  isAnimationActive={false}
                />
              );
            }
            if (entry.kind === "area") {
              return (
                <Area
                  key={entry.key}
                  dataKey={entry.key}
                  name={entry.name}
                  type="linear"
                  stackId={entry.stack}
                  fill={color}
                  fillOpacity={0.22}
                  stroke={color}
                  strokeWidth={2.5}
                  strokeDasharray={entry.dash}
                  dot={
                    rows.length === 1 || rows.some((row) => row[entry.key] == null)
                      ? {
                          r: 4,
                          fill: color,
                          stroke: "var(--lq-plot-bg)",
                          strokeWidth: 1.5,
                          strokeDasharray: "none",
                        }
                      : false
                  }
                  connectNulls={false}
                  isAnimationActive={false}
                />
              );
            }
            return (
              <Bar
                key={entry.key}
                dataKey={entry.key}
                name={entry.name}
                fill={entry.spacer ? "transparent" : color}
                fillOpacity={entry.fillOpacity}
                stroke={entry.fillOpacity ? color : undefined}
                stackId={entry.stack}
                maxBarSize={48}
                radius={
                  entry.stack ? 0 : horizontal ? [0, 4, 4, 0] : entry.colorFor ? 3 : [4, 4, 0, 0]
                }
                tooltipType={entry.spacer ? "none" : undefined}
                isAnimationActive={false}
              >
                {entry.colorFor &&
                  rows.map((row, i) => <Cell key={i} fill={entry.colorFor?.(row)} />)}
              </Bar>
            );
          })}
          {reference && (
            <ReferenceLine
              {...(horizontal ? { x: reference.value } : { y: reference.value })}
              stroke={reference.color ?? budgetStroke}
              strokeDasharray={reference.label ? "5 4" : undefined}
              strokeWidth={1.6}
              ifOverflow="extendDomain"
            />
          )}
        </ComposedChart>
      </ChartContainer>
    </figure>
  );
}
