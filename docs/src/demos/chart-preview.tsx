import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  ChartContainer,
  ChartLegend,
  ChartTooltip,
  type ChartConfig,
} from "@liquid-glass/registry/components/charts/chart";

const visits = [
  { period: "Mon", visits: 122 },
  { period: "Tue", visits: 148 },
  { period: "Wed", visits: 179 },
];
const config = { visits: { label: "Visits", color: "var(--lq-plot-first)" } } satisfies ChartConfig;

export function ChartPrimitiveDemo() {
  return (
    <ChartContainer config={config} aria-label="Daily visits">
      <BarChart data={visits} accessibilityLayer margin={{ top: 12, right: 8, left: 0 }}>
        <CartesianGrid vertical={false} strokeDasharray="3 4" />
        <XAxis dataKey="period" tickLine={false} axisLine={false} />
        <YAxis width={40} tickLine={false} axisLine={false} />
        <ChartTooltip />
        <ChartLegend />
        <Bar
          dataKey="visits"
          fill="var(--color-visits)"
          radius={[4, 4, 0, 0]}
          maxBarSize={52}
          isAnimationActive={false}
        />
      </BarChart>
    </ChartContainer>
  );
}
