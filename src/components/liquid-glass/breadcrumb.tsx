import * as React from "react";

import { cn } from "./component-utils";

function Breadcrumb(props: React.ComponentProps<"nav">) {
  return <nav aria-label="breadcrumb" data-lq="" data-slot="breadcrumb" {...props} />;
}

function BreadcrumbList({
  className,
  ...props
}: React.ComponentProps<"ol">) {
  return (
    <ol
      data-lq="" data-slot="breadcrumb-list"
      className={cn(
        "m-0 flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 p-0 list-none text-sm text-[var(--lg-muted)]",
        className,
      )}
      {...props}
    />
  );
}

function BreadcrumbItem({
  className,
  ...props
}: React.ComponentProps<"li">) {
  return (
    <li
      data-lq="" data-slot="breadcrumb-item"
      className={cn("inline-flex min-w-0 max-w-full items-baseline gap-2 [overflow-wrap:anywhere]", className)}
      {...props}
    />
  );
}

function BreadcrumbLink({
  className,
  ...props
}: React.ComponentProps<"a">) {
  return (
    <a
      data-lq="" data-slot="breadcrumb-link"
      className={cn(
        "min-w-0 rounded-[var(--lq-small-radius)] outline-none transition-colors hover:text-[var(--lg-foreground)] focus-visible:ring-2 focus-visible:ring-[var(--lg-focus)]",
        className,
      )}
      {...props}
    />
  );
}

function BreadcrumbPage({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      aria-current="page"
      data-lq="" data-slot="breadcrumb-page"
      className={cn("min-w-0 font-semibold text-[var(--lg-foreground)]", className)}
      {...props}
    />
  );
}

// Keep this inside the following BreadcrumbItem so the separator cannot orphan.
function BreadcrumbSeparator({
  children,
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      aria-hidden="true"
      data-lq="" data-slot="breadcrumb-separator"
      className={cn("shrink-0 select-none text-[var(--lg-muted)]/70", className)}
      {...props}
    >
      {children ?? "/"}
    </span>
  );
}

function BreadcrumbEllipsis({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      aria-hidden="true"
      data-lq="" data-slot="breadcrumb-ellipsis"
      className={cn(
        "inline-flex size-8 items-center justify-center rounded-full bg-[var(--lg-surface)] [box-shadow:var(--lq-inset-shadow)]",
        className,
      )}
      {...props}
    >
      <svg aria-hidden="true" className="size-4" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.5" /><circle cx="12" cy="12" r="1.5" /><circle cx="19" cy="12" r="1.5" /></svg>
      <span className="sr-only">More</span>
    </span>
  );
}

export {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
};
