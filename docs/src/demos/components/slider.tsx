"use client";

import * as React from "react";
import * as Slider from "@liquid-glass/registry/components/slider";
import { GlassSurface } from "@liquid-glass/registry/components/glass-theme";

export default function SliderDemo() {
  const [volume, setVolume] = React.useState(42);
  return (
    <GlassSurface className="w-full max-w-sm p-5">
      <div className="flex items-baseline justify-between gap-4">
        <span className="font-semibold">Playback volume</span>
        <output className="text-sm font-medium tabular-nums">{volume}%</output>
      </div>
      <Slider.Slider value={volume} onValueChange={setVolume} thumbLabels={["Volume"]} />
    </GlassSurface>
  );
}
