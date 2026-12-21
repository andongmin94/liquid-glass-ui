"use client";

import * as ScrollArea from "@liquid-glass/registry/components/scroll-area";

export default function ScrollAreaDemo() {
  return (
    <ScrollArea.ScrollArea
      className="h-36 w-full max-w-xs rounded-xl border border-[var(--lg-border)]"
      viewportProps={{ "aria-label": "Recent drafts", tabIndex: 0 }}
    >
      <ul className="m-0 grid gap-3 p-4 text-sm">
        {["Atlas", "Brighton", "Cedar", "Dawn", "Elm", "Field notes", "Gallery"].map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </ScrollArea.ScrollArea>
  );
}
