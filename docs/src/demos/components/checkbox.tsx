"use client";

import * as React from "react";
import * as Checkbox from "@liquid-glass/registry/components/checkbox";

export default function CheckboxDemo() {
  const [checked, setChecked] = React.useState(false);
  return (
    <label className="inline-flex items-center gap-2 text-sm">
      <Checkbox.Checkbox
        checked={checked}
        onCheckedChange={(value) => setChecked(value === true)}
      />
      {checked ? "Workspace updates enabled" : "Receive workspace updates"}
    </label>
  );
}
