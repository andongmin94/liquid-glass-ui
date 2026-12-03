"use client";

import * as React from "react";
import * as Select from "../../components/liquid-glass/select";

export default function SelectDemo() {
  const [region, setRegion] = React.useState("seoul");
  return <div className="grid w-full max-w-xs gap-3">
    <Select.Select value={region} onValueChange={value => { if (value) setRegion(value); }} items={{ seoul: "Seoul", berlin: "Berlin", toronto: "Toronto" }}>
      <Select.SelectTrigger aria-label="Region"><Select.SelectValue /></Select.SelectTrigger>
      <Select.SelectContent><Select.SelectItem value="seoul">Seoul</Select.SelectItem><Select.SelectItem value="berlin">Berlin</Select.SelectItem><Select.SelectItem value="toronto">Toronto</Select.SelectItem></Select.SelectContent>
    </Select.Select>
    <label className="grid gap-2 text-sm">Native select<Select.NativeSelect value={region} onChange={event => setRegion(event.target.value)}>
      <Select.NativeSelectOption value="seoul">Seoul</Select.NativeSelectOption><Select.NativeSelectOption value="berlin">Berlin</Select.NativeSelectOption><Select.NativeSelectOption value="toronto">Toronto</Select.NativeSelectOption>
    </Select.NativeSelect></label>
  </div>;
}
