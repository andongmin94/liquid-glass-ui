"use client";

import * as HoverCard from "../../components/liquid-glass/hover-card";

export default function HoverCardDemo() {
  return <HoverCard.HoverCard>
    <HoverCard.HoverCardTrigger render={<a href="mailto:jules@example.com" className="font-semibold underline underline-offset-4" />}>Jules Patel</HoverCard.HoverCardTrigger>
    <HoverCard.HoverCardContent><strong>Jules Patel</strong><p className="text-sm text-[var(--lg-muted)]">Design systems lead · Studio North</p></HoverCard.HoverCardContent>
  </HoverCard.HoverCard>;
}
