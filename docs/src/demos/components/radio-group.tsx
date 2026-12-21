"use client";

import * as RadioGroup from "@liquid-glass/registry/components/radio-group";

export default function RadioGroupDemo() {
  return (
    <RadioGroup.RadioGroup aria-label="Preferred layout" name="layout" defaultValue="grid">
      <label className="flex items-center gap-2">
        <RadioGroup.RadioGroupItem value="grid" />
        Grid view
      </label>
      <label className="flex items-center gap-2">
        <RadioGroup.RadioGroupItem value="list" />
        List view
      </label>
    </RadioGroup.RadioGroup>
  );
}
