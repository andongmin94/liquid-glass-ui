"use client";

import * as React from "react";
import { Card } from "@liquid-glass/registry/components/card";
import * as Meter from "@liquid-glass/registry/components/meter";
import * as Slider from "@liquid-glass/registry/components/slider";

export default function MeterDemo() {
  const [percent, setPercent] = React.useState(64);
  return (
    <Card variant="inset" className="grid w-full max-w-xs p-4 gap-3">
      <Meter.Meter value={percent}>
        <div className="flex justify-between">
          <Meter.MeterLabel>Workspace storage</Meter.MeterLabel>
          <Meter.MeterValue />
        </div>
        <Meter.MeterTrack>
          <Meter.MeterIndicator />
        </Meter.MeterTrack>
      </Meter.Meter>
      <Slider.Slider
        value={percent}
        onValueChange={(value) => setPercent(value)}
        thumbLabels={["Percent used"]}
      />
    </Card>
  );
}
