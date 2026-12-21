"use client";

import { useId, useState } from "react";
import { Badge } from "@liquid-glass/registry/components/badge";
import { Button } from "@liquid-glass/registry/components/button";

export default function BadgeDemo() {
  const [review, setReview] = useState(false);
  const checklist = useId();
  return (
    <div
      data-lq=""
      className="grid max-w-lg justify-items-start gap-3 rounded-[var(--lq-panel-radius)] bg-[var(--lg-surface)] p-4 text-[var(--lg-foreground)]"
    >
      <div className="flex flex-wrap items-center gap-2">
        <strong>Release notes</strong>
        <Badge variant={review ? "primary" : "outline"} role="status">
          {review ? "In review" : "Draft"}
        </Badge>
        <Badge
          variant="neutral"
          render={
            <a
              aria-label="Review checklist"
              href={`#${checklist}`}
              className="underline underline-offset-2"
            />
          }
        >
          Review checklist
        </Badge>
      </div>
      <Button
        size="sm"
        variant="outline"
        complete={review}
        completeLabel="Return to draft"
        onClick={() => setReview(!review)}
      >
        Request review
      </Button>
      <p
        id={checklist}
        tabIndex={-1}
        className="m-0 scroll-mt-24 rounded-[var(--lq-small-radius)] px-2 py-1 text-sm text-[var(--lg-muted)] target:bg-[var(--lq-selected)] target:text-[var(--lg-foreground)]"
      >
        Confirm the version number and verify the deployment links.
      </p>
    </div>
  );
}
