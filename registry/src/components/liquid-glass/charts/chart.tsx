"use client";

import * as React from "react";
import {
  Legend,
  ResponsiveContainer,
  Tooltip,
  usePlotArea,
  type LegendPayload,
  type TooltipContentProps,
} from "recharts";
import "../glass.css";
import "./chart.css";

export type ChartConfig = Record<
  string,
  {
    label?: React.ReactNode;
    icon?: React.ComponentType;
  } & (
    | { color?: string; theme?: never }
    | {
        color?: never;
        theme: { light: string; dark: string };
      }
  )
>;

type ChartContainerProps = Omit<React.ComponentProps<"div">, "children"> & {
  config?: ChartConfig;
  children: React.ComponentProps<typeof ResponsiveContainer>["children"];
};

const ChartContext = React.createContext<ChartConfig>({});

export function ChartContainer({
  config = {},
  children,
  className,
  style,
  ...props
}: ChartContainerProps) {
  const colors = Object.fromEntries(
    Object.entries(config).map(([key, item]) => [
      `--color-${key}`,
      item.theme ? `light-dark(${item.theme.light}, ${item.theme.dark})` : item.color,
    ]),
  );

  return (
    <ChartContext.Provider value={config}>
      <div
        {...props}
        data-lq=""
        data-slot="chart"
        className={`lq-chart-plot ${className ?? ""}`}
        style={{ ...colors, ...style }}
      >
        <ResponsiveContainer width="100%" height="100%" minWidth={0}>
          {children}
        </ResponsiveContainer>
      </div>
    </ChartContext.Provider>
  );
}

type TooltipProps = TooltipContentProps<number, string>;
export type ChartTooltipDetail = {
  key: string;
  label: string;
  format(value: number): React.ReactNode;
};
type ContentProps = Partial<
  Pick<TooltipProps, "active" | "payload" | "label" | "labelFormatter" | "formatter">
> & {
  hideLabel?: boolean;
  hideIndicator?: boolean;
  indicator?: "line" | "dot" | "dashed";
  nameKey?: string;
  labelKey?: string;
  className?: string;
  details?: readonly ChartTooltipDetail[];
};

export function ChartTooltipContent({
  active,
  payload,
  label,
  labelFormatter,
  formatter,
  hideLabel,
  hideIndicator,
  indicator = "dot",
  nameKey,
  labelKey,
  className,
  details,
}: ContentProps) {
  const config = React.useContext(ChartContext);
  const visible = payload?.filter((entry) => entry.type !== "none");
  if (!active || !visible?.length) return null;

  const labelValue = labelKey
    ? (config[labelKey]?.label ?? visible[0].payload?.[labelKey])
    : (config[String(label)]?.label ?? label ?? visible[0].name);
  const detailRows = details?.flatMap(({ key, label, format }) => {
    const value = visible[0].payload?.[key];
    return value === null || typeof value === "number"
      ? [{ key, label, value: value === null ? "—" : format(value) }]
      : [];
  });

  return (
    <div className={`lq-chart-tooltip ${className ?? ""}`} role="status">
      {!hideLabel && labelValue != null && (
        <strong>{labelFormatter ? labelFormatter(labelValue, visible) : labelValue}</strong>
      )}
      <ul>
        {visible.map((entry, index) => {
          const key = String(nameKey ? entry.payload?.[nameKey] : (entry.dataKey ?? entry.name));
          const name = config[key]?.label ?? entry.name ?? key;
          const Icon = config[key]?.icon;
          const formatted =
            entry.value == null
              ? "—"
              : formatter
                ? formatter(entry.value as number, String(entry.name ?? key), entry, index, visible)
                : undefined;
          const color = config[key] ? `var(--color-${key}, var(--lq-plot-first))` : entry.color;

          return (
            <li key={`${key}-${index}`}>
              {!hideIndicator &&
                (Icon ? (
                  <Icon />
                ) : (
                  <i aria-hidden="true" data-indicator={indicator} style={{ color }} />
                ))}
              <span>{Array.isArray(formatted) ? formatted[1] : name}</span>
              <b>
                {Array.isArray(formatted)
                  ? formatted[0]
                  : (formatted ??
                    (typeof entry.value === "number"
                      ? entry.value.toLocaleString()
                      : String(entry.value)))}
              </b>
            </li>
          );
        })}
      </ul>
      {Boolean(detailRows?.length) && (
        <dl className="lq-chart-tooltip-details">
          {detailRows?.map(({ key, label, value }) => (
            <div key={key}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}

export function ChartTooltip(props: React.ComponentProps<typeof Tooltip>) {
  const plot = usePlotArea();
  return (
    <Tooltip
      isAnimationActive={false}
      wrapperStyle={
        plot &&
        ({
          // Recharts can clamp a resized tooltip only if its measured box fits the plot.
          maxWidth: plot.width,
          display: "flex",
          justifyContent: "flex-end",
          "--lq-tooltip-width": `${plot.x + plot.width}px`,
        } as React.CSSProperties)
      }
      cursor={{ stroke: "var(--lq-plot-muted)", fill: "var(--lq-plot-line)", fillOpacity: 0.46 }}
      {...props}
      content={props.content ?? <ChartTooltipContent />}
    />
  );
}

export function ChartLegendContent({
  payload,
  hideIcon,
  nameKey,
}: {
  payload?: readonly LegendPayload[];
  hideIcon?: boolean;
  nameKey?: string;
}) {
  const config = React.useContext(ChartContext);
  if (!payload?.length) return null;

  return (
    <ul className="lq-chart-legend" aria-label="Series">
      {payload
        .filter((entry) => entry.type !== "none")
        .map((entry, index) => {
          const key = String(
            nameKey
              ? entry.payload?.[nameKey as keyof typeof entry.payload]
              : (entry.dataKey ?? entry.value),
          );
          const item = config[key];
          const Icon = item?.icon;
          return (
            <li key={`${key}-${index}`}>
              {!hideIcon &&
                (Icon ? <Icon /> : <i aria-hidden="true" style={{ color: entry.color }} />)}
              {item?.label ?? entry.value}
            </li>
          );
        })}
    </ul>
  );
}

export function ChartLegend(props: React.ComponentProps<typeof Legend>) {
  return <Legend {...props} content={props.content ?? <ChartLegendContent />} />;
}
