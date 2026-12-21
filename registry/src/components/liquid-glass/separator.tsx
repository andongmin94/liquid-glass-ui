import * as React from "react";

import { cn } from "./component-utils";

interface SeparatorProps extends React.ComponentProps<"div"> {
  decorative?: boolean;
  orientation?: "horizontal" | "vertical";
}

function Separator({
  className,
  decorative = true,
  orientation = "horizontal",
  ...props
}: SeparatorProps) {
  return (
    <div
      role={decorative ? "none" : "separator"}
      aria-hidden={decorative || undefined}
      aria-orientation={decorative ? undefined : orientation}
      data-lq=""
      data-slot="separator"
      data-orientation={orientation}
      className={cn(
        "shrink-0 bg-[var(--lg-border)]",
        orientation === "horizontal"
          ? "h-px w-full [box-shadow:0_1px_0_var(--lq-rim-light)]"
          : "h-full min-h-4 w-px [box-shadow:1px_0_0_var(--lq-rim-light)]",
        className,
      )}
      {...props}
    />
  );
}

export { Separator };
