"use client";

import { useState } from "react";
import { Alert, AlertDescription, AlertTitle } from "@liquid-glass/registry/components/alert";
import { Button } from "@liquid-glass/registry/components/button";

export default function AlertDemo() {
  const [synced, setSynced] = useState(false);
  return (
    <div className="grid w-full max-w-sm justify-items-start gap-3">
      <Alert variant={synced ? "success" : "destructive"} role="status">
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="9" />
          <path d={synced ? "m8 12 3 3 5-6" : "M12 7v6m0 3h.01"} />
        </svg>
        <AlertTitle>{synced ? "Draft synced" : "Sync paused"}</AlertTitle>
        <AlertDescription>
          {synced
            ? "Your team can open the latest draft."
            : "Your changes are saved on this device."}
        </AlertDescription>
      </Alert>
      <Button
        size="sm"
        variant="outline"
        complete={synced}
        completeLabel="Work offline"
        onClick={() => setSynced(!synced)}
      >
        Retry sync
      </Button>
    </div>
  );
}
