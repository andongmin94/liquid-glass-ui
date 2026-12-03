"use client";

import * as React from "react";
import * as Select from "../../components/liquid-glass/select";

const regions = [
  { value: "seoul", label: "Seoul" },
  { value: "berlin", label: "Berlin" },
  { value: "toronto", label: "Toronto" },
  { value: "singapore", label: "Singapore · Asia-Pacific operations" },
] as const;

export default function SelectDemo() {
  const [region, setRegion] = React.useState<string>("seoul");
  return <div className="grid w-full max-w-xs gap-3">
    <Select.Select value={region} onValueChange={value => { if (value) setRegion(value); }} items={regions}>
      <Select.SelectTrigger aria-label="Region"><Select.SelectValue /></Select.SelectTrigger>
      <Select.SelectContent>
        {regions.map(({ value, label }) => <Select.SelectItem key={value} value={value}>{label}</Select.SelectItem>)}
      </Select.SelectContent>
    </Select.Select>
    <label className="grid min-w-0 gap-2 text-sm">
      <span className="w-fit rounded-md bg-[var(--lg-surface)] px-2 py-0.5">Native select</span>
      <Select.NativeSelect value={region} onChange={event => setRegion(event.target.value)}>
        {regions.map(({ value, label }) => <Select.NativeSelectOption key={value} value={value}>{label}</Select.NativeSelectOption>)}
      </Select.NativeSelect>
    </label>
  </div>;
}
