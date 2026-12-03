"use client";

import * as Separator from "../../components/liquid-glass/separator";

export default function SeparatorDemo() {
  return <div className="grid w-full max-w-xs gap-3"><strong>Workspace settings</strong><Separator.Separator /><p className="text-sm text-[var(--lg-muted)]">Manage members and access.</p></div>;
}
