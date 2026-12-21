"use client";

import * as React from "react";
import { Card } from "@liquid-glass/registry/components/card";
import * as Button from "@liquid-glass/registry/components/button";
import * as Progress from "@liquid-glass/registry/components/progress";

export default function ProgressDemo() {
  const [progress, setProgress] = React.useState(45);
  return (
    <Card variant="inset" className="grid w-full max-w-xs p-4 gap-3">
      <div className="flex justify-between text-sm">
        <span>Import progress</span>
        <output>{progress}%</output>
      </div>
      <Progress.Progress value={progress} aria-label="Import progress" />
      <Button.Button
        className="w-fit"
        complete={progress === 100}
        completeLabel="Restart"
        onClick={() => setProgress((value) => (value === 100 ? 0 : Math.min(100, value + 15)))}
      >
        Import more
      </Button.Button>
    </Card>
  );
}
