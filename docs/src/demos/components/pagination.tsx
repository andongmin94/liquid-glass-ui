"use client";

import { useId, useState } from "react";
import * as Pagination from "@liquid-glass/registry/components/pagination";

const updates = [
  {
    title: "October release",
    description: "New billing filters and expanded language support are available now.",
  },
  { title: "September release", description: "The review queue now groups feedback by project." },
  {
    title: "August release",
    description: "The new archive view keeps inactive projects and past decisions together.",
  },
];

export default function PaginationDemo() {
  const viewId = useId();
  const [page, setPage] = useState(1);
  const update = updates[page - 1];

  return (
    <div data-lq="" className="mx-auto grid w-full max-w-md gap-3">
      <section
        id={viewId}
        className="grid min-h-28 content-start gap-1 rounded-[var(--lg-radius)] border border-[color:var(--lg-border)] bg-[var(--lg-surface)] p-4"
        role="status"
      >
        <p className="text-xs text-[var(--lg-muted)]">
          Page {page} of {updates.length}
        </p>
        <h3 className="font-semibold text-[var(--lg-foreground)]">{update.title}</h3>
        <p className="text-sm text-[var(--lg-muted)]">{update.description}</p>
      </section>
      <Pagination.Pagination>
        <Pagination.PaginationContent>
          <Pagination.PaginationItem>
            <Pagination.PaginationPrevious
              href={page > 1 ? `#${viewId}` : undefined}
              aria-disabled={page === 1}
              tabIndex={page === 1 ? -1 : 0}
              onClick={() => setPage((current) => Math.max(current - 1, 1))}
            />
          </Pagination.PaginationItem>
          {updates.map(({ title }, index) => (
            <Pagination.PaginationItem key={title}>
              <Pagination.PaginationLink
                tabIndex={0}
                href={`#${viewId}`}
                isActive={page === index + 1}
                onClick={() => setPage(index + 1)}
              >
                {index + 1}
              </Pagination.PaginationLink>
            </Pagination.PaginationItem>
          ))}
          <Pagination.PaginationItem>
            <Pagination.PaginationNext
              href={page < updates.length ? `#${viewId}` : undefined}
              aria-disabled={page === updates.length}
              tabIndex={page === updates.length ? -1 : 0}
              onClick={() => setPage((current) => Math.min(current + 1, updates.length))}
            />
          </Pagination.PaginationItem>
        </Pagination.PaginationContent>
      </Pagination.Pagination>
    </div>
  );
}
