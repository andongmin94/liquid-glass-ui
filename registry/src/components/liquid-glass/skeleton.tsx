import * as React from "react";

import { cn } from "./component-utils";

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-lq=""
      data-slot="skeleton"
      aria-hidden="true"
      className={cn(
        "relative overflow-hidden rounded-[calc(var(--lq-panel-radius)*0.65)] bg-[var(--lq-inset)]",
        className,
      )}
      {...props}
    />
  );
}

export { Skeleton };
