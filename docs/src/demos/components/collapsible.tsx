"use client";

import * as Collapsible from "@liquid-glass/registry/components/collapsible";

export default function CollapsibleDemo() {
  return (
    <Collapsible.Collapsible className="w-full max-w-xs">
      <Collapsible.CollapsibleTrigger>Connection details</Collapsible.CollapsibleTrigger>
      <Collapsible.CollapsibleContent>
        <p className="p-3 text-sm">Last synced today at 09:24.</p>
      </Collapsible.CollapsibleContent>
    </Collapsible.Collapsible>
  );
}
