"use client";

import * as React from "react";
import { DayButton, DayPicker, NextMonthButton, PreviousMonthButton } from "@daypicker/react";
import { cn } from "./component-utils";
import { tactilePress } from "./tactile-press";
import "./calendar.css";

type CalendarProps = React.ComponentProps<typeof DayPicker>;

const monthButtonClass =
  "pointer-events-auto grid size-9 cursor-pointer place-items-center rounded-[var(--lg-radius)] border border-[color:var(--lg-border)] bg-[var(--lg-surface)] [box-shadow:var(--lq-control-shadow)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--lg-focus)] disabled:cursor-default disabled:opacity-35 aria-disabled:cursor-default aria-disabled:opacity-35 [&>svg]:size-4";

function TactileDay(props: React.ComponentProps<typeof DayButton>) {
  return <DayButton data-slot="calendar-day" {...props} {...tactilePress(props)} />;
}
function TactileNextMonth(props: React.ComponentProps<typeof NextMonthButton>) {
  return <NextMonthButton data-slot="calendar-next" {...props} {...tactilePress(props)} />;
}
function TactilePreviousMonth(props: React.ComponentProps<typeof PreviousMonthButton>) {
  return <PreviousMonthButton data-slot="calendar-previous" {...props} {...tactilePress(props)} />;
}

function Calendar({
  className,
  classNames,
  components,
  showOutsideDays = true,
  ...props
}: CalendarProps) {
  return (
    <div data-lq="" data-slot="calendar" className="max-w-full">
      <DayPicker
        showOutsideDays={showOutsideDays}
        components={{
          DayButton: TactileDay,
          NextMonthButton: TactileNextMonth,
          PreviousMonthButton: TactilePreviousMonth,
          ...components,
        }}
        className={cn(
          "w-fit min-w-0 max-w-full rounded-[var(--lq-panel-radius)] border border-transparent bg-[var(--lg-surface)] p-4 text-[var(--lg-foreground)] [box-shadow:var(--lq-control-shadow)] [--cell-size:clamp(1.75rem,7.5vw,2.25rem)]",
          props.showWeekNumber ? "[--calendar-columns:8]" : "[--calendar-columns:7]",
          className,
        )}
        classNames={{
          months: "relative flex max-w-full flex-wrap justify-center gap-6",
          month: cn(
            "flex min-w-0 max-w-full grow flex-col gap-3 w-[calc(var(--cell-size)*var(--calendar-columns))]",
            props.navLayout && "relative",
          ),
          month_caption: cn(
            "flex h-10 items-center",
            props.navLayout === "after" ? "justify-start pe-20" : "justify-center px-10",
          ),
          caption_label: "min-w-0 text-center text-sm font-semibold leading-5 text-balance",
          nav: cn(
            "pointer-events-none absolute top-0 flex h-10 items-center rtl:[&_svg]:rotate-180",
            props.navLayout === "after" ? "end-0 gap-1" : "inset-x-0 justify-between",
          ),
          button_previous: cn(
            monthButtonClass,
            props.navLayout === "around" && "absolute start-0 top-0 z-10",
          ),
          button_next: cn(
            monthButtonClass,
            props.navLayout === "around" && "absolute end-0 top-0 z-10",
          ),
          chevron: "fill-current",
          dropdowns: "flex items-center justify-center gap-2 text-sm font-semibold",
          dropdown_root:
            "relative rounded-[var(--lq-small-radius)] focus-within:ring-2 focus-within:ring-[var(--lg-focus)]",
          dropdown: "absolute inset-0 cursor-pointer opacity-0",
          month_grid: "w-full table-fixed border-collapse",
          weekdays: "border-b border-[var(--lg-border)]",
          weekday: "h-8 text-center text-xs font-medium text-[var(--lg-muted)]",
          week: "h-[calc(var(--cell-size)+0.25rem)]",
          week_number_header: "h-8 text-center",
          week_number: "text-center text-xs text-[var(--lg-muted)]",
          day: "h-[var(--cell-size)] p-0 text-center text-sm",
          day_button:
            "mx-auto grid h-[var(--cell-size)] w-full max-w-[var(--cell-size)] min-w-0 cursor-pointer place-items-center rounded-[var(--lg-radius)] border border-transparent font-medium outline-none focus-visible:relative focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-[var(--lg-focus)] disabled:pointer-events-none disabled:opacity-35",
          selected:
            "[&:not(.lq-range-middle)>button]:border-[color:var(--lg-accent)] [&:not(.lq-range-middle)>button]:bg-[var(--lq-selected)] [&:not(.lq-range-middle)>button]:font-semibold [&:not(.lq-range-middle)>button]:text-[var(--lg-accent)]",
          range_start: "rounded-s-[var(--lq-small-radius)] bg-[var(--lq-selected)]",
          range_middle:
            "lq-range-middle bg-[var(--lq-selected)] [&>button]:rounded-none [&>button]:bg-transparent [&>button]:text-[var(--lg-foreground)] [&>button]:shadow-none",
          range_end: "rounded-e-[var(--lq-small-radius)] bg-[var(--lq-selected)]",
          today: "[&>button]:border-[var(--lg-focus)]",
          outside: "text-[var(--lg-muted)]",
          disabled: "cursor-not-allowed",
          hidden: "invisible",
          footer: "max-w-64 pt-3 text-sm text-[var(--lg-muted)]",
          ...classNames,
        }}
        {...props}
      />
    </div>
  );
}

export { Calendar };
export type { CalendarProps };
