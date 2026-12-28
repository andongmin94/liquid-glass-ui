"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import { Button } from "../button";
import { ChartChannel, type ChannelPoint } from "../charts/chart-channel";
import { ChartConversion } from "../charts/chart-conversion";
import { currencyUnits, sum } from "../charts/chart-frame";
import { ChartRevenueTarget } from "../charts/chart-revenue-target";
import { NativeSelect, NativeSelectOption } from "../select";
import { Empty, Metrics, Panel, Workspace } from "./workspace";

/** One observation per channel. Dates are ISO dates or timestamps with an explicit UTC offset. Visits and conversions are whole counts, with at most one conversion per visit. */
export type AnalyticsRecord = {
  date: string;
  channel: string;
  revenue: number;
  target: number;
  visits: number;
  converted: number;
};
export type AnalyticsTemplateProps = {
  records?: readonly AnalyticsRecord[];
  locale?: string;
  currency?: string;
  onExport?: (csv: string, filename: string) => void;
};

const channels = ["Organic", "Direct", "Referral"];
const demoRecords: AnalyticsRecord[] = Array.from({ length: 30 }, (_, index) => index + 1)
  .filter((day) => day !== 24 && day !== 11)
  .flatMap((day) =>
    channels.map((channel, index) => ({
      date: `2026-10-${String(day).padStart(2, "0")}`,
      channel,
      revenue: 1720 + day * 36 + (day % 5) * 120 - index * 255,
      target: 2290 + day * 9 - index * 210,
      visits: 510 + day * 8 + (day % 4) * 22 - index * 75,
      converted: 28 + (day % 5) * 3 + index * 7,
    })),
  );

const dayMilliseconds = 86_400_000;

function dateKey(timestamp: number) {
  return new Date(timestamp).toISOString().slice(0, 10);
}

function observationDay(value: string) {
  const date =
    /^(\d{4}-\d{2}-\d{2})(?:T\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:?\d{2}))?$/.exec(
      value,
    )?.[1];
  if (!date) return null;
  const midnight = Date.parse(date);
  // Date.parse rolls February 30 into March. Validate the local date before applying the offset.
  if (!Number.isFinite(midnight) || dateKey(midnight) !== date) return null;
  const timestamp = Date.parse(value);
  return Number.isFinite(timestamp) ? dateKey(timestamp) : null;
}

function downloadReport(csv: string, filename: string) {
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function summarize(
  records: readonly AnalyticsRecord[],
  end: string | undefined,
  days: number,
  channel?: string,
) {
  const daily = new Map<
    string,
    { revenue: number; target: number; visits: number; converted: number }
  >();
  const acquisition = new Map<string, ChannelPoint>();
  const endTime = end ? Date.parse(`${end}T00:00:00Z`) : NaN;
  const dates = Number.isFinite(endTime)
    ? Array.from({ length: days }, (_, index) =>
        dateKey(endTime - (days - index - 1) * dayMilliseconds),
      )
    : [];

  for (const row of records) {
    if (
      !dates.length ||
      row.date < dates[0] ||
      row.date > dates[dates.length - 1] ||
      (channel !== undefined && channel !== row.channel)
    )
      continue;
    const totals = daily.get(row.date) ?? { revenue: 0, target: 0, visits: 0, converted: 0 };
    totals.revenue += row.revenue;
    totals.target += row.target;
    totals.visits += row.visits;
    totals.converted += row.converted;
    daily.set(row.date, totals);
    const mix = acquisition.get(row.channel) ?? { channel: row.channel, visits: 0, converted: 0 };
    mix.visits += row.visits;
    mix.converted += row.converted;
    acquisition.set(row.channel, mix);
  }

  const summary = { visits: 0, converted: 0 };
  for (const observation of daily.values()) {
    summary.visits += observation.visits;
    summary.converted += observation.converted;
  }

  return {
    dates,
    daily,
    acquisition: [...acquisition.values()].sort((a, b) => b.visits - a.visits),
    summary,
  };
}

export function AnalyticsTemplate({
  records = demoRecords,
  locale = "en-US",
  currency = "USD",
  onExport = downloadReport,
}: AnalyticsTemplateProps) {
  const [days, setDays] = useState(14);
  const [channel, setChannel] = useState<string | undefined>();
  const observations: AnalyticsRecord[] = [];
  for (const [index, record] of records.entries()) {
    const date = observationDay(record.date);
    if (
      !date ||
      !Number.isFinite(record.revenue) ||
      !Number.isFinite(record.target) ||
      !Number.isSafeInteger(record.visits) ||
      !Number.isSafeInteger(record.converted) ||
      record.visits < 0 ||
      record.converted < 0 ||
      record.converted > record.visits
    ) {
      return (
        <Workspace
          brand="Signal Reports"
          title="Performance overview"
          description="Review the source data to continue."
        >
          <p role="alert" className="lq-workspace-status" data-error="true">
            Invalid observation at row {index + 1}.{" "}
            {!date
              ? "Use a valid ISO date or a timestamp with a UTC offset."
              : "Check the amounts and whole visit counts. Converted visits cannot exceed visits."}
          </p>
        </Workspace>
      );
    }
    observations.push({ ...record, date });
  }
  const sortedDates = observations.map((record) => record.date).sort();
  const lastDate = sortedDates.at(-1);
  const channelOptions = [...new Set(observations.map((record) => record.channel))].sort();
  const { dates, daily, acquisition, summary } = summarize(observations, lastDate, days, channel);
  const dateFormat = new Intl.DateTimeFormat(locale, {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
  const number = new Intl.NumberFormat(locale);
  const money = new Intl.NumberFormat(locale, { style: "currency", currency });
  const { scale, decimal, toMinorUnits } = currencyUnits(currency);
  const percent = new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 2 });
  const revenueData = dates.map((date) => ({
    label: dateFormat.format(new Date(date)),
    revenue: daily.get(date)?.revenue ?? null,
    target: daily.get(date)?.target ?? null,
  }));
  const revenue =
    sum(revenueData, (row) => (row.revenue == null ? null : toMinorUnits(row.revenue))) / scale;
  const conversionData = dates.map((date) => ({
    label: dateFormat.format(new Date(date)),
    visits: daily.get(date)?.visits ?? null,
    converted: daily.get(date)?.converted ?? null,
  }));

  function exportReport() {
    const rows = dates.map((date) => {
      const row = daily.get(date);
      return row
        ? [date, decimal(row.revenue), decimal(row.target), row.visits, row.converted].join(",")
        : `${date},,,,`;
    });
    onExport(
      [`date,revenue_${currency},target_${currency},visits,converted`, ...rows].join("\r\n"),
      `analytics-${lastDate}.csv`,
    );
  }

  return (
    <Workspace
      brand="Signal Reports"
      title="Performance overview"
      description="Review daily revenue, acquisition, and conversion in one reporting workspace."
      actions={
        <Button variant="outline" disabled={!daily.size} onClick={exportReport}>
          <Download size={16} aria-hidden /> Export CSV
        </Button>
      }
    >
      <Panel
        title="Report filters"
        description="Each reporting window ends on the latest date in the dataset."
      >
        <div className="lq-workspace-filters">
          <label className="lq-workspace-field">
            <span>Reporting period</span>
            <NativeSelect value={days} onChange={(event) => setDays(Number(event.target.value))}>
              {[7, 14, 30].map((value) => (
                <NativeSelectOption key={value} value={value}>
                  {value} days
                </NativeSelectOption>
              ))}
            </NativeSelect>
          </label>
          <label className="lq-workspace-field">
            <span>Acquisition channel</span>
            <NativeSelect
              value={channel === undefined ? "all" : `channel:${channel}`}
              onChange={(event) =>
                setChannel(event.target.value === "all" ? undefined : event.target.value.slice(8))
              }
            >
              <NativeSelectOption value="all">All channels</NativeSelectOption>
              {channel !== undefined && !channelOptions.includes(channel) && (
                <NativeSelectOption value={`channel:${channel}`}>{channel}</NativeSelectOption>
              )}
              {channelOptions.map((option) => (
                <NativeSelectOption value={`channel:${option}`} key={option}>
                  {option}
                </NativeSelectOption>
              ))}
            </NativeSelect>
          </label>
          <Button
            variant="ghost"
            disabled={days === 14 && channel === undefined}
            onClick={() => {
              setDays(14);
              setChannel(undefined);
            }}
          >
            Reset filters
          </Button>
        </div>
        <p className="lq-workspace-status" role="status">
          {dates.length
            ? `${dates[0]} to ${lastDate} · ${daily.size} of ${days} days recorded`
            : "No reporting dates available."}
        </p>
      </Panel>
      <Metrics
        items={[
          { label: "Revenue", value: daily.size ? money.format(revenue) : "—" },
          { label: "Visits", value: daily.size ? number.format(summary.visits) : "—" },
          { label: "Converted visits", value: daily.size ? number.format(summary.converted) : "—" },
          {
            label: "Conversion rate",
            value: summary.visits > 0 ? percent.format(summary.converted / summary.visits) : "—",
          },
        ]}
      />
      {daily.size ? (
        <>
          <ChartRevenueTarget data={revenueData} currency={currency} locale={locale} />
          <div className="lq-workspace-grid">
            <ChartChannel data={acquisition} locale={locale} />
            <ChartConversion data={conversionData} locale={locale} />
          </div>
          <p className="lq-workspace-muted">
            Blank days in the charts and CSV indicate missing observations. The conversion rate is
            undefined for a day with zero visits.
          </p>
        </>
      ) : (
        <Empty>No observations for the selected period and channel.</Empty>
      )}
    </Workspace>
  );
}
