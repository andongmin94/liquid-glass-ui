"use client";

import { useId, useState } from "react";
import { Globe2 } from "lucide-react";
import * as Select from "@liquid-glass/registry/components/select";

const groups = [
  {
    label: "Asia Pacific",
    regions: [
      { value: "seoul", label: "Seoul", available: true },
      { value: "singapore", label: "Singapore · Asia-Pacific operations", available: true },
      { value: "sydney", label: "Sydney · under maintenance", available: false },
    ],
  },
  { label: "Europe", regions: [{ value: "berlin", label: "Berlin", available: true }] },
  { label: "Americas", regions: [{ value: "toronto", label: "Toronto", available: true }] },
];
const regions = groups.flatMap((group) => group.regions);

export default function SelectDemo() {
  const id = useId();
  const [region, setRegion] = useState("seoul");

  return (
    <div
      data-lq=""
      className="grid w-full max-w-sm min-w-0 gap-4 rounded-[calc(var(--lg-radius)+6px)] border border-[color:var(--lg-border)] bg-[var(--lg-surface)] text-[var(--lg-foreground)] p-4 [box-shadow:var(--lq-control-shadow)]"
    >
      <div className="grid min-w-0 gap-2">
        <label htmlFor={id} className="text-sm font-semibold">
          Deployment region
        </label>
        <Select.Select
          value={region}
          onValueChange={(value) => {
            if (value) setRegion(value);
          }}
          items={regions}
          name="region"
        >
          <Select.SelectTrigger
            id={id}
            aria-label="Deployment region"
            aria-describedby={id + "-hint"}
          >
            <Globe2 aria-hidden className="size-4 text-[var(--lg-muted)]" />
            <Select.SelectValue />
          </Select.SelectTrigger>
          <Select.SelectContent>
            {groups.map((group) => (
              <Select.SelectGroup key={group.label}>
                <Select.SelectLabel>{group.label}</Select.SelectLabel>
                {group.regions.map(({ value, label, available }) => (
                  <Select.SelectItem key={value} value={value} disabled={!available}>
                    {label}
                  </Select.SelectItem>
                ))}
              </Select.SelectGroup>
            ))}
          </Select.SelectContent>
        </Select.Select>
      </div>
      <div className="border-s-2 border-[color:var(--lg-accent)] ps-3">
        <p id={id + "-hint"} className="m-0 text-sm text-[var(--lg-muted)]">
          Preview endpoint
        </p>
        <output className="block font-mono text-sm [overflow-wrap:anywhere]">
          api.{region}.example
        </output>
      </div>
      <details className="border-t border-[color:var(--lg-border)]/50 pt-3 text-sm">
        <summary className="cursor-pointer rounded-sm font-medium focus-visible:outline-2 focus-visible:outline-[color:var(--lg-focus)]">
          Native select example
        </summary>
        <label className="mt-3 grid min-w-0 gap-2">
          <span className="text-[var(--lg-muted)]">Deployment region (native)</span>
          <Select.NativeSelect value={region} onChange={(event) => setRegion(event.target.value)}>
            {groups.map((group) => (
              <Select.NativeSelectGroup key={group.label} label={group.label}>
                {group.regions.map(({ value, label, available }) => (
                  <Select.NativeSelectOption key={value} value={value} disabled={!available}>
                    {label}
                  </Select.NativeSelectOption>
                ))}
              </Select.NativeSelectGroup>
            ))}
          </Select.NativeSelect>
        </label>
      </details>
    </div>
  );
}
