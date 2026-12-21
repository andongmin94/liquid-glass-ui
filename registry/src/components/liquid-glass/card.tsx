import * as React from "react";

import { cn } from "./component-utils";
import { GlassSurface } from "./glass-theme";

const cardVariants = {
  glass: "lq-inset-glass",
  raised:
    "border-[color:var(--lq-glass-edge)] bg-[var(--lg-surface)] shadow-[inset_0_1px_var(--lq-rim-light),var(--lq-panel-shadow)]",
  accent:
    "border-transparent bg-[var(--lg-accent)] text-[var(--lg-accent-foreground)] shadow-[var(--lq-panel-shadow)] [&_[data-slot=card-description]]:text-[var(--lg-accent-foreground)]",
  soft: "bg-[var(--lq-soft)] shadow-none",
  inset: "bg-[var(--lg-surface)] shadow-[var(--lq-inset-shadow)]",
  flat: "border border-[color:var(--lg-border)] bg-[var(--lg-surface)]",
} as const;

type CardVariant = keyof typeof cardVariants;

interface CardProps extends React.ComponentProps<"div"> {
  variant?: CardVariant;
}

function Card({ className, variant = "raised", ...props }: CardProps) {
  const Surface = variant === "glass" ? GlassSurface : "div";
  return (
    <Surface
      data-lq=""
      data-slot="card"
      data-variant={variant}
      className={cn(
        "flex min-w-0 flex-col gap-4 rounded-[var(--lq-panel-radius)] border border-transparent py-5 text-[var(--lg-foreground)] transition-shadow duration-[var(--lq-duration)] motion-reduce:transition-none",
        cardVariants[variant],
        className,
      )}
      {...props}
    />
  );
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-lq=""
      data-slot="card-header"
      className={cn(
        "grid min-w-0 auto-rows-min gap-x-4 gap-y-1 px-5 has-[>[data-slot=card-action]]:grid-cols-[minmax(0,1fr)_auto]",
        className,
      )}
      {...props}
    />
  );
}

function CardTitle({ className, ...props }: React.ComponentProps<"h3">) {
  return (
    <h3
      data-lq=""
      data-slot="card-title"
      className={cn(
        "min-w-0 text-base font-semibold leading-6 tracking-tight [overflow-wrap:anywhere]",
        className,
      )}
      {...props}
    />
  );
}

function CardDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-lq=""
      data-slot="card-description"
      className={cn(
        "min-w-0 text-sm leading-relaxed text-[var(--lg-muted)] [overflow-wrap:anywhere]",
        className,
      )}
      {...props}
    />
  );
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-lq=""
      data-slot="card-action"
      className={cn("col-start-2 row-span-2 row-start-1 self-start justify-self-end", className)}
      {...props}
    />
  );
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div data-lq="" data-slot="card-content" className={cn("min-w-0 px-5", className)} {...props} />
  );
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-lq=""
      data-slot="card-footer"
      className={cn("flex min-w-0 flex-wrap items-center gap-3 px-5", className)}
      {...props}
    />
  );
}

export {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  cardVariants,
};
