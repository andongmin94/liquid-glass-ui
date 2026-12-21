"use client";

import * as React from "react";
import * as Toolbar from "@liquid-glass/registry/components/toolbar";

export default function ToolbarDemo() {
  const [feedback, setFeedback] = React.useState("Ready to edit");
  return (
    <div className="grid gap-3">
      <Toolbar.Toolbar aria-label="Editing tools">
        <Toolbar.ToolbarGroup>
          <Toolbar.ToolbarButton onClick={() => setFeedback("Made bold")}>
            Bold
          </Toolbar.ToolbarButton>
          <Toolbar.ToolbarButton onClick={() => setFeedback("Made italic")}>
            Italic
          </Toolbar.ToolbarButton>
        </Toolbar.ToolbarGroup>
        <Toolbar.ToolbarSeparator />
        <Toolbar.ToolbarButton onClick={() => setFeedback("Formatting cleared")}>
          Clear
        </Toolbar.ToolbarButton>
      </Toolbar.Toolbar>
      <output className="text-sm">{feedback}</output>
    </div>
  );
}
