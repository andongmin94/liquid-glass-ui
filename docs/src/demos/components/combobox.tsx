"use client";

import { useId, useState } from "react";
import { Clock3, Search } from "lucide-react";
import * as Combobox from "@liquid-glass/registry/components/combobox";

const timeZones = [
  { city: "London", id: "Europe/London" },
  { city: "Seoul", id: "Asia/Seoul" },
  { city: "Tokyo", id: "Asia/Tokyo" },
  { city: "Singapore", id: "Asia/Singapore" },
  { city: "San Francisco", id: "America/Los_Angeles" },
  { city: "Toronto", id: "America/Toronto" },
];
type TimeZone = (typeof timeZones)[number];

export default function ComboboxDemo() {
  const id = useId();
  const [timeZone, setTimeZone] = useState<TimeZone | null>(null);

  return (
    <div
      data-lq=""
      className="grid w-full max-w-sm min-w-0 gap-4 rounded-[calc(var(--lg-radius)+6px)] border border-[color:var(--lg-border)] bg-[var(--lg-surface)] text-[var(--lg-foreground)] p-4 [box-shadow:var(--lq-control-shadow)]"
    >
      <Combobox.Combobox
        autoHighlight
        items={timeZones}
        itemToStringLabel={(entry) => entry.city}
        itemToStringValue={(entry) => entry.id}
        filter={(entry, query) => {
          const searchable = entry.city + " " + entry.id.replaceAll("_", " ");
          return searchable.toLowerCase().includes(query.trim().toLowerCase());
        }}
        value={timeZone}
        onValueChange={setTimeZone}
      >
        <div className="grid min-w-0 gap-2">
          <label className="text-sm font-semibold" htmlFor={id}>
            Search time zones
          </label>
          <div className="relative min-w-0">
            <Search
              aria-hidden
              className="pointer-events-none absolute inset-y-0 start-3 my-auto size-4 text-[var(--lg-muted)]"
            />
            <Combobox.ComboboxInput
              id={id}
              aria-describedby={id + "-help"}
              className="h-11 ps-9 pe-20"
              placeholder="City or zone ID"
              autoComplete="off"
            />
            <div className="absolute inset-y-0 end-1 flex items-center">
              <Combobox.ComboboxClear aria-label="Clear time zone" />
              <Combobox.ComboboxTrigger aria-label="Show time zones" />
            </div>
          </div>
        </div>
        <Combobox.ComboboxContent>
          <Combobox.ComboboxEmpty>No matching time zones.</Combobox.ComboboxEmpty>
          <Combobox.ComboboxList>
            {(entry: TimeZone) => (
              <Combobox.ComboboxItem key={entry.id} value={entry}>
                <span className="grid min-w-0 gap-0.5 [overflow-wrap:anywhere]">
                  <span className="font-semibold">{entry.city}</span>
                  <span className="text-xs text-[var(--lq-menu-muted)]">{entry.id}</span>
                </span>
              </Combobox.ComboboxItem>
            )}
          </Combobox.ComboboxList>
        </Combobox.ComboboxContent>
      </Combobox.Combobox>
      <div className="flex min-w-0 items-start gap-2.5 border-t border-[color:var(--lg-border)]/50 pt-3 text-sm">
        <Clock3 className="mt-0.5 size-4 shrink-0 text-[var(--lg-accent)]" aria-hidden />
        <div className="min-w-0">
          <p id={id + "-help"} className="m-0 font-medium">
            Daily digest time zone
          </p>
          <output className="mt-0.5 block text-[var(--lg-muted)] [overflow-wrap:anywhere]">
            {timeZone ? timeZone.id : "Uses your device time zone until you choose."}
          </output>
        </div>
      </div>
    </div>
  );
}
