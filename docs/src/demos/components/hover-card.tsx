"use client";

import { useId, useState } from "react";
import * as HoverCard from "@liquid-glass/registry/components/hover-card";

export default function HoverCardDemo() {
  const profile = useId();
  const [revealed, setRevealed] = useState(false);

  return (
    <div data-lq="" className="grid w-full max-w-sm gap-3 text-sm text-[var(--lg-muted)]">
      <div className="rounded-[var(--lg-radius)] border border-[color:var(--lg-border)] bg-[var(--lg-surface)] p-3">
        Project owner{" "}
        <HoverCard.HoverCard>
          <HoverCard.HoverCardTrigger
            render={
              <a
                aria-label="Jules Patel"
                tabIndex={0}
                href={`#${profile}`}
                className="font-semibold text-[var(--lg-accent)] underline underline-offset-4"
                onClick={() => setRevealed(true)}
              />
            }
          >
            Jules Patel
          </HoverCard.HoverCardTrigger>
          <HoverCard.HoverCardContent>
            <div className="flex min-w-0 items-center gap-3">
              <div
                aria-hidden="true"
                className="grid size-10 shrink-0 place-items-center rounded-full bg-[var(--lq-selected)] font-semibold text-[var(--lg-accent)]"
              >
                JP
              </div>
              <div>
                <strong>Jules Patel</strong>
                <p className="text-sm text-[var(--lg-muted)]">Design systems lead · Studio North</p>
              </div>
            </div>
          </HoverCard.HoverCardContent>
        </HoverCard.HoverCard>
      </div>
      <section
        hidden={!revealed}
        className="rounded-[var(--lg-radius)] border border-[color:var(--lg-border)] bg-[var(--lg-surface)] p-4"
      >
        <h3
          id={profile}
          tabIndex={-1}
          className="scroll-mt-24 font-semibold text-[var(--lg-foreground)]"
        >
          Jules Patel’s profile
        </h3>
        <p className="mt-1">
          Jules maintains the Studio North component library and reviews accessibility for new
          releases.
        </p>
      </section>
    </div>
  );
}
