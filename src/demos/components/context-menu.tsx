"use client";

import * as React from "react";
import * as ContextMenu from "../../components/liquid-glass/context-menu";

export default function ContextMenuDemo() {
  const [action, setAction] = React.useState("No action selected");
  return <div className="grid w-full max-w-xs gap-3"><ContextMenu.ContextMenu>
    <ContextMenu.ContextMenuTrigger tabIndex={0} className="grid min-h-24 place-items-center rounded-xl border border-dashed border-[var(--lg-border)] p-2 text-center text-sm">Right-click or press Shift + F10</ContextMenu.ContextMenuTrigger>
    <ContextMenu.ContextMenuContent>{["Duplicate", "Rename", "Archive"].map(item => <ContextMenu.ContextMenuItem key={item} onClick={() => setAction(item)}>{item}</ContextMenu.ContextMenuItem>)}</ContextMenu.ContextMenuContent>
  </ContextMenu.ContextMenu><output className="text-sm">{action}</output></div>;
}
