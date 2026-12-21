"use client";

import * as ToggleGroup from "@liquid-glass/registry/components/toggle-group";

export default function ToggleGroupDemo() {
  return (
    <ToggleGroup.ToggleGroup aria-label="View density" defaultValue={["Comfortable"]}>
      <ToggleGroup.ToggleGroupItem value="Compact">Compact</ToggleGroup.ToggleGroupItem>
      <ToggleGroup.ToggleGroupItem value="Comfortable">Comfortable</ToggleGroup.ToggleGroupItem>
    </ToggleGroup.ToggleGroup>
  );
}
