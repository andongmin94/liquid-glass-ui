"use client";

import * as Button from "@liquid-glass/registry/components/button";
import * as Sonner from "@liquid-glass/registry/components/sonner";
import { useState } from "react";

export default function SonnerDemo() {
  const [records, setRecords] = useState(0);
  function importRecords() {
    setRecords((previous) => previous + 3);
    Sonner.toast.success("Import complete", {
      description: "Three records were added.",
      action: { label: "Undo", onClick: () => setRecords((previous) => previous - 3) },
    });
  }
  return (
    <div data-lq="" className="grid justify-items-center gap-3">
      <Sonner.Toaster />
      <p
        role="status"
        className="rounded-full bg-[var(--lg-surface)] px-3 py-1 text-sm tabular-nums text-[var(--lg-foreground)]"
      >
        {records ? records + " records imported." : "No records imported."}
      </p>
      <Button.Button onClick={importRecords}>Import three records</Button.Button>
    </div>
  );
}
