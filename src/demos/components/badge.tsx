"use client";

import * as Badge from "../../components/liquid-glass/badge";

export default function BadgeDemo() {
  return <div className="flex flex-wrap gap-2"><Badge.Badge>Draft</Badge.Badge><Badge.Badge variant="primary">In review</Badge.Badge><Badge.Badge variant="outline">Archived</Badge.Badge></div>;
}
