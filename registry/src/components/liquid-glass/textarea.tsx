import * as React from "react";

import { cn } from "./component-utils";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-lq=""
      data-slot="textarea"
      className={cn(
        "min-h-24 w-full min-w-0 resize-y rounded-[calc(var(--lq-panel-radius)*0.7)] border border-[color:var(--lg-border)] bg-[var(--lg-surface)] px-3 py-3 text-sm font-normal tracking-normal leading-6 text-[var(--lg-foreground)] [box-shadow:inset_0_1px_2px_var(--lq-edge-shadow)] outline-hidden transition-[box-shadow,border-color] duration-[var(--lq-duration)] motion-reduce:transition-none placeholder:text-[var(--lg-muted)] focus:border-[color:var(--lg-focus)] focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-[color:var(--lg-focus)] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-60 disabled:shadow-none disabled:[background-image:none] disabled:border-[color:var(--lg-border)] read-only:border-[color:var(--lg-border)] read-only:shadow-none read-only:[background-image:none] read-only:bg-[var(--lq-soft)] aria-invalid:border-[var(--lg-danger)] aria-invalid:focus-visible:outline-[color:var(--lg-danger)]",
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };
