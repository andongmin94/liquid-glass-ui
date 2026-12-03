"use client";

import { useState } from "react";
import { Button } from "../../components/liquid-glass/button";
import { Separator } from "../../components/liquid-glass/separator";

export default function SeparatorDemo() {
  const [horizontal, setHorizontal] = useState(false);
  return <div className="grid w-full max-w-xs justify-items-start gap-4">
    <div className={horizontal ? "grid w-full gap-3" : "flex w-full items-center gap-4"}>
      <strong>Workspace</strong><Separator decorative={false} orientation={horizontal ? "horizontal" : "vertical"} />
      <span className="text-sm text-[var(--lg-muted)]">Team settings</span>
    </div>
    <Button size="sm" variant="outline" complete={horizontal} completeLabel="Use row layout" onClick={() => setHorizontal(!horizontal)}>Use stacked layout</Button>
  </div>;
}
