"use client";

import * as React from "react";
import * as Switch from "@liquid-glass/registry/components/switch";
import { GlassSurface } from "@liquid-glass/registry/components/glass-theme";

export default function SwitchDemo() {
  const [enabled, setEnabled] = React.useState(true);
  return (
    <GlassSurface className="w-full max-w-sm p-5">
      <label className="flex items-center justify-between gap-5">
        <span className="grid gap-1">
          <span className="font-semibold">Background sync</span>
          <span className="text-sm text-[var(--lg-muted)]">
            {enabled ? "Updates arrive automatically." : "Updates are paused."}
          </span>
        </span>
        <Switch.Switch
          aria-label="Background sync"
          checked={enabled}
          onCheckedChange={setEnabled}
        />
      </label>
    </GlassSurface>
  );
}
