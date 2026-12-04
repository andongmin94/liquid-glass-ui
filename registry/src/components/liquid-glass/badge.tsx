"use client";

import * as React from "react";
import { useRender } from "@base-ui/react/use-render";

import { cn } from "./component-utils";

const badgeVariants = {
  default:
    "border-[color:var(--lg-border)] bg-[var(--lg-surface)] text-[var(--lg-foreground)] shadow-none",
  neutral: "border-[color:var(--lq-glass-edge)] bg-[var(--lq-inset)] text-[var(--lg-foreground)]",
  primary:
    "border-[color:color-mix(in_srgb,var(--lg-accent)_55%,var(--lg-surface))] bg-[var(--lq-selected)] text-[var(--lg-accent)] shadow-none",
  soft: "border-transparent bg-[var(--lq-inset)] text-[var(--lg-muted)]",
  outline: "border-[color:var(--lg-border)] bg-transparent text-[var(--lg-foreground)]",
  destructive:
    "border-transparent bg-[color:var(--lg-danger)]/12 text-[var(--lg-danger)]",
} as const;

type BadgeVariant = keyof typeof badgeVariants;

interface BadgeProps extends React.ComponentProps<"span"> {
  variant?: BadgeVariant;
  render?: React.ReactElement;
}

function Badge({ className, variant = "default", render, ref, ...props }: BadgeProps) {
  return useRender({
    defaultTagName: "span",
    render,
    ref,
    props: {
      "data-lq": "",
      "data-slot": "badge",
      "data-variant": variant,
      className: cn(
        "inline-flex w-fit max-w-full min-w-0 items-center justify-center gap-1 whitespace-normal [overflow-wrap:anywhere] break-keep text-balance align-middle text-center rounded-[var(--lq-small-radius)] border px-2 py-0.5 text-xs font-semibold leading-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--lg-focus)] [&_svg]:pointer-events-none [&_svg]:size-3 [&_svg]:shrink-0",
        badgeVariants[variant],
        className,
      ),
      ...props,
    },
  });
}

export { Badge, badgeVariants };
