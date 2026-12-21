import * as React from "react";

import { cn } from "./component-utils";

function Label({ className, ...props }: React.ComponentProps<"label">) {
  return (
    <label
      data-lq=""
      data-slot="label"
      className={cn(
        "inline-flex min-w-0 items-center gap-2 text-sm font-semibold leading-snug [overflow-wrap:anywhere] text-[var(--lg-foreground)] peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

export { Label };
