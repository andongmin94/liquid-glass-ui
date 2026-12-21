import * as React from "react";

import { cn } from "./component-utils";

function Pagination({ className, ...props }: React.ComponentProps<"nav">) {
  return (
    <nav
      role="navigation"
      aria-label="pagination"
      data-lq=""
      data-slot="pagination"
      className={cn("@container/pagination mx-auto flex w-full min-w-0 justify-center", className)}
      {...props}
    />
  );
}

function PaginationContent({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-lq=""
      data-slot="pagination-content"
      className={cn(
        "m-0 flex max-w-full flex-wrap items-center justify-center gap-1 rounded-[var(--lg-radius)] bg-[var(--lg-surface)] p-1 list-none",
        className,
      )}
      {...props}
    />
  );
}

function PaginationItem({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      data-lq=""
      data-slot="pagination-item"
      className={cn(
        "flex min-w-0 @max-[17rem]/pagination:has-[>[data-slot=pagination-ellipsis]]:hidden",
        className,
      )}
      {...props}
    />
  );
}

type PaginationLinkProps = React.ComponentProps<"a"> & {
  isActive?: boolean;
};

function PaginationLink({
  className,
  isActive = false,
  "aria-disabled": ariaDisabled,
  href,
  onClick,
  tabIndex,
  ...props
}: PaginationLinkProps) {
  const disabled = ariaDisabled === true || ariaDisabled === "true";
  return (
    <a
      aria-current={isActive ? "page" : undefined}
      aria-disabled={ariaDisabled}
      role={disabled ? "link" : undefined}
      href={disabled ? undefined : href}
      onClick={disabled ? undefined : onClick}
      tabIndex={tabIndex ?? (disabled ? -1 : undefined)}
      data-lq=""
      data-slot="pagination-link"
      data-active={isActive || undefined}
      className={cn(
        "inline-flex size-10 shrink-0 items-center justify-center rounded-[var(--lg-radius)] border text-sm font-semibold leading-5 tabular-nums aria-disabled:cursor-not-allowed aria-disabled:opacity-40 aria-disabled:shadow-none outline-none transition-[box-shadow,color,background-color] duration-[var(--lq-duration)] motion-reduce:transition-none not-aria-disabled:active:bg-[var(--lq-selected)] not-aria-disabled:active:shadow-[var(--lq-inset-shadow)] focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-3 focus-visible:outline-[var(--lg-focus)]",
        isActive
          ? "border-[color:var(--lg-border)] bg-[var(--lq-soft)] text-[var(--lg-accent)] [box-shadow:var(--lq-control-shadow)]"
          : "border-transparent bg-transparent text-[var(--lg-foreground)] not-aria-disabled:hover:bg-[var(--lq-soft)]",
        className,
      )}
      {...props}
    />
  );
}

function PaginationPrevious({
  className,
  children,
  ...props
}: React.ComponentProps<typeof PaginationLink>) {
  return (
    <PaginationLink
      aria-label="Go to previous page"
      className={cn(
        "h-auto min-h-10 min-w-10 w-auto max-w-full gap-1 px-2 py-2 text-center [overflow-wrap:anywhere]",
        className,
      )}
      {...props}
    >
      <svg
        aria-hidden="true"
        className="size-4 shrink-0 rtl:rotate-180"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m14 6-6 6 6 6" />
      </svg>
      <span data-lq="" data-slot="pagination-label" className="@max-[24rem]/pagination:sr-only">
        {children ?? "Previous"}
      </span>
    </PaginationLink>
  );
}

function PaginationNext({
  className,
  children,
  ...props
}: React.ComponentProps<typeof PaginationLink>) {
  return (
    <PaginationLink
      aria-label="Go to next page"
      className={cn(
        "h-auto min-h-10 min-w-10 w-auto max-w-full gap-1 px-2 py-2 text-center [overflow-wrap:anywhere]",
        className,
      )}
      {...props}
    >
      <span data-lq="" data-slot="pagination-label" className="@max-[24rem]/pagination:sr-only">
        {children ?? "Next"}
      </span>
      <svg
        aria-hidden="true"
        className="size-4 shrink-0 rtl:rotate-180"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m10 6 6 6-6 6" />
      </svg>
    </PaginationLink>
  );
}

function PaginationEllipsis({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      aria-hidden="true"
      data-lq=""
      data-slot="pagination-ellipsis"
      className={cn(
        "inline-flex size-10 items-center justify-center text-sm text-[var(--lg-muted)]",
        className,
      )}
      {...props}
    >
      <svg aria-hidden="true" className="size-4" viewBox="0 0 24 24" fill="currentColor">
        <circle cx="5" cy="12" r="1.5" />
        <circle cx="12" cy="12" r="1.5" />
        <circle cx="19" cy="12" r="1.5" />
      </svg>
      <span className="sr-only">More pages</span>
    </span>
  );
}

export {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
};
