"use client";

import { Fragment, useId, useState } from "react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@liquid-glass/registry/components/breadcrumb";

const views = [
  {
    label: "Workspace",
    description: "Open the reports collection to find your team’s latest release summary.",
  },
  {
    label: "Reports",
    description: "Review the analysis and decisions that were published this quarter.",
  },
  {
    label: "Report",
    description: "October release summary · 12 changes shipped and 3 decisions recorded.",
  },
];

export default function BreadcrumbDemo() {
  const contentId = useId();
  const [location, setLocation] = useState(2);
  const view = views[location];
  const next = views[location + 1];

  return (
    <div data-lq="" className="mx-auto grid w-full max-w-md gap-3">
      <Breadcrumb aria-label="Workspace breadcrumb">
        <BreadcrumbList>
          {views.slice(0, location + 1).map(({ label }, index) => (
            <Fragment key={label}>
              {index > 0 && <BreadcrumbSeparator />}
              <BreadcrumbItem>
                {index === location ? (
                  <BreadcrumbPage>{label}</BreadcrumbPage>
                ) : (
                  <BreadcrumbLink
                    href={`#${contentId}`}
                    tabIndex={0}
                    onClick={() => setLocation(index)}
                  >
                    {label}
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
            </Fragment>
          ))}
        </BreadcrumbList>
      </Breadcrumb>
      <section className="grid min-h-32 content-start gap-2 rounded-[var(--lg-radius)] border border-[color:var(--lg-border)] bg-[var(--lg-surface)] p-4 [overflow-wrap:anywhere]">
        <h3
          id={contentId}
          tabIndex={-1}
          className="scroll-mt-24 font-semibold text-[var(--lg-foreground)]"
        >
          {view.label}
        </h3>
        <p className="text-sm text-[var(--lg-muted)]">{view.description}</p>
        {next && (
          <a
            className="w-fit text-sm font-semibold text-[var(--lg-accent)] underline-offset-4 hover:underline"
            href={`#${contentId}`}
            onClick={() => setLocation(location + 1)}
          >
            {next.label}
          </a>
        )}
      </section>
    </div>
  );
}
