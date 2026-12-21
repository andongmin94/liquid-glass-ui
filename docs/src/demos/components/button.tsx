"use client";

import * as React from "react";
import * as Button from "@liquid-glass/registry/components/button";

export default function ButtonDemo() {
  const [status, setStatus] = React.useState<"idle" | "saving" | "saved">("idle");
  const [marked, setMarked] = React.useState(false);
  const [showTip, setShowTip] = React.useState(false);
  const tipId = React.useId();
  React.useEffect(() => {
    if (status !== "saving") return;
    const timer = window.setTimeout(() => setStatus("saved"), 850);
    return () => window.clearTimeout(timer);
  }, [status]);
  return (
    <div data-lq="" className="grid gap-3">
      <div className="flex flex-wrap items-center gap-3">
        <Button.Button
          variant="primary"
          loading={status === "saving"}
          loadingLabel="Saving changes…"
          complete={status === "saved"}
          completeLabel="Changes saved"
          onClick={() => setStatus("saving")}
        >
          Save changes
        </Button.Button>
        <Button.Button
          variant="outline"
          disabled={status === "saving"}
          onClick={() => setStatus("idle")}
        >
          Reset
        </Button.Button>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Button.Button
          aria-label="Bookmark"
          aria-pressed={marked}
          complete={marked}
          completeLabel="Bookmarked"
          onClick={() => setMarked((value) => !value)}
        >
          Bookmark
        </Button.Button>
        <div className="rounded-full bg-[var(--lg-surface)]">
          <Button.Button
            variant="ghost"
            aria-expanded={showTip}
            aria-controls={tipId}
            complete={showTip}
            completeLabel="Hide shortcut"
            onClick={() => setShowTip((value) => !value)}
          >
            Show shortcut
          </Button.Button>
        </div>
      </div>
      <p
        id={tipId}
        hidden={!showTip}
        role="status"
        className="m-0 w-fit max-w-full rounded-lg bg-[var(--lg-surface)] px-3 py-2 text-sm text-[var(--lg-foreground)]"
      >
        Press Tab to focus a button, then Enter to activate it.
      </p>
    </div>
  );
}
