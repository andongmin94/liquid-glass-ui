"use client";

import * as Marquee from "../../components/liquid-glass/marquee";

export default function MarqueeDemo() {
  return <Marquee.Marquee className="w-full max-w-sm" items={["Design", "Engineering", "Editorial", "Research"]} label="Workspace teams" duration={16} />;
}
